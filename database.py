
import sqlite3
from pathlib import Path
from datetime import datetime, date, timedelta
from contextlib import contextmanager

DB_PATH = Path(__file__).with_name('hospital.db')

@contextmanager
def connect_db():
    conn = sqlite3.connect(DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    conn.execute('PRAGMA foreign_keys = ON')
    try:
        with conn:
            yield conn
    finally:
        conn.close()


def create_tables():
    with connect_db() as db:
        db.executescript('''
        CREATE TABLE IF NOT EXISTS departments (
            department_id INTEGER PRIMARY KEY,
            name TEXT NOT NULL UNIQUE
        );
        CREATE TABLE IF NOT EXISTS doctors (
            doctor_id INTEGER PRIMARY KEY,
            department_id INTEGER NOT NULL REFERENCES departments(department_id),
            name TEXT NOT NULL,
            UNIQUE(department_id, name)
        );
        CREATE TABLE IF NOT EXISTS patients (
            patient_id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            phone TEXT NOT NULL UNIQUE,
            email TEXT
        );
        CREATE TABLE IF NOT EXISTS doctor_availability (
            slot_id INTEGER PRIMARY KEY,
            doctor_id INTEGER NOT NULL REFERENCES doctors(doctor_id),
            slot_date TEXT NOT NULL,
            slot_time TEXT NOT NULL,
            UNIQUE(doctor_id, slot_date, slot_time)
        );
        CREATE TABLE IF NOT EXISTS conversations (
            session_id INTEGER PRIMARY KEY,
            patient_id INTEGER NOT NULL REFERENCES patients(patient_id),
            started_at TEXT DEFAULT CURRENT_TIMESTAMP,
            ended_at TEXT,
            summary TEXT
        );
        CREATE TABLE IF NOT EXISTS appointments (
            appointment_id INTEGER PRIMARY KEY,
            patient_id INTEGER NOT NULL REFERENCES patients(patient_id),
            slot_id INTEGER NOT NULL REFERENCES doctor_availability(slot_id),
            status TEXT NOT NULL DEFAULT 'Confirmed'
                CHECK(status IN ('Confirmed','Cancelled','Completed')),
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );
        CREATE UNIQUE INDEX IF NOT EXISTS one_active_booking
            ON appointments(slot_id) WHERE status = 'Confirmed';
        CREATE TABLE IF NOT EXISTS service_requests (
            request_id INTEGER PRIMARY KEY,
            patient_id INTEGER NOT NULL REFERENCES patients(patient_id),
            request_type TEXT NOT NULL,
            description TEXT,
            status TEXT DEFAULT 'Pending staff review',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );
        CREATE TABLE IF NOT EXISTS action_logs (
            log_id INTEGER PRIMARY KEY,
            session_id INTEGER REFERENCES conversations(session_id),
            action_type TEXT NOT NULL,
            result TEXT NOT NULL,
            details TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );
        ''')
    print('All eight tables created successfully!')


def seed_data():
    departments = {
        'Cardiology': ['Dr. Sharma', 'Dr. Meera'],
        'Neurology': ['Dr. Priya', 'Dr. Arjun'],
        'Orthopaedics': ['Dr. Ahmed', 'Dr. Kiran'],
        'Dermatology': ['Dr. Sara', 'Dr. Neha'],
        'Paediatrics': ['Dr. Anjali', 'Dr. Rahul'],
        'Gynaecology': ['Dr. Farah', 'Dr. Kavya'],
        'General Medicine': ['Dr. Ravi', 'Dr. Anita'],
        'ENT': ['Dr. Sameer', 'Dr. Divya']
    }
    with connect_db() as db:
        for department, names in departments.items():
            db.execute('INSERT OR IGNORE INTO departments(name) VALUES (?)', (department,))
            dep_id = db.execute('SELECT department_id FROM departments WHERE name=?', (department,)).fetchone()[0]
            for name in names:
                db.execute('INSERT OR IGNORE INTO doctors(department_id,name) VALUES (?,?)', (dep_id,name))
        doctors = db.execute('SELECT doctor_id FROM doctors').fetchall()
        for offset in range(1, 15):
            day = date.today() + timedelta(days=offset)
            if day.weekday() == 6:
                continue
            for doctor in doctors:
                for time in ('10:00','10:30','11:00','11:30','14:00','14:30'):
                    db.execute('INSERT OR IGNORE INTO doctor_availability(doctor_id,slot_date,slot_time) VALUES (?,?,?)', (doctor[0],day.isoformat(),time))
    print('Sample departments, doctors and slots ready!')


def add_patient(name, phone, email=''):
    if not name.strip() or not phone.strip():
        raise ValueError('Name and phone are required.')
    with connect_db() as db:
        db.execute('BEGIN IMMEDIATE')
        row = db.execute('SELECT patient_id FROM patients WHERE phone=?', (phone.strip(),)).fetchone()
        if row:
            return row[0]
        return db.execute('INSERT INTO patients(name,phone,email) VALUES (?,?,?)', (name.strip(),phone.strip(),email)).lastrowid


def list_departments():
    with connect_db() as db:
        return [dict(r) for r in db.execute('SELECT * FROM departments ORDER BY department_id')]


def list_doctors(department_id):
    with connect_db() as db:
        return [dict(r) for r in db.execute('SELECT * FROM doctors WHERE department_id=?', (department_id,))]


def available_slots(doctor_id):
    with connect_db() as db:
        return [dict(r) for r in db.execute('''SELECT s.* FROM doctor_availability s
            WHERE doctor_id=? AND (slot_date || ' ' || slot_time)>?
            AND NOT EXISTS (SELECT 1 FROM appointments a WHERE a.slot_id=s.slot_id AND a.status='Confirmed')
            ORDER BY slot_date,slot_time''', (doctor_id,datetime.now().strftime('%Y-%m-%d %H:%M')))]


def result(success, message, **extra):
    return dict(success=success,message=message,**extra)


def check_slot(db, slot_id):
    slot = db.execute('SELECT * FROM doctor_availability WHERE slot_id=?', (slot_id,)).fetchone()
    if not slot:
        return 'Slot does not exist.'
    if datetime.fromisoformat(slot['slot_date']+' '+slot['slot_time']) <= datetime.now():
        return 'Appointment slot is in the past.'
    if db.execute("SELECT 1 FROM appointments WHERE slot_id=? AND status='Confirmed'", (slot_id,)).fetchone():
        return 'Slot already booked.'
    return None


def book_appointment(patient_id, slot_id):
    with connect_db() as db:
        db.execute('BEGIN IMMEDIATE')
        if not db.execute('SELECT 1 FROM patients WHERE patient_id=?',(patient_id,)).fetchone():
            return result(False,'Patient not found.')
        error = check_slot(db,slot_id)
        if error:
            return result(False,error)
        aid = db.execute('INSERT INTO appointments(patient_id,slot_id) VALUES (?,?)',(patient_id,slot_id)).lastrowid
        return result(True,'Appointment booked successfully!',appointment_id=aid)


def cancel_appointment(patient_id, appointment_id):
    with connect_db() as db:
        cursor = db.execute("UPDATE appointments SET status='Cancelled' WHERE patient_id=? AND appointment_id=? AND status='Confirmed'",(patient_id,appointment_id))
        return result(bool(cursor.rowcount),'Appointment cancelled successfully!' if cursor.rowcount else 'Active appointment not found.')


def reschedule_appointment(patient_id, appointment_id, new_slot_id):
    with connect_db() as db:
        db.execute('BEGIN IMMEDIATE')
        old = db.execute("SELECT slot_id FROM appointments WHERE patient_id=? AND appointment_id=? AND status='Confirmed'",(patient_id,appointment_id)).fetchone()
        if not old:
            return result(False,'Active appointment not found.')
        if old[0] == new_slot_id:
            return result(False,'Choose a different slot.')
        error = check_slot(db,new_slot_id)
        if error:
            return result(False,error)
        db.execute('UPDATE appointments SET slot_id=? WHERE appointment_id=?',(new_slot_id,appointment_id))
        return result(True,'Appointment rescheduled successfully!')


def view_appointments(patient_id):
    with connect_db() as db:
        return [dict(r) for r in db.execute('''SELECT a.appointment_id,d.name AS doctor,
            dep.name AS department,s.slot_date,s.slot_time,a.status
            FROM appointments a JOIN doctor_availability s ON a.slot_id=s.slot_id
            JOIN doctors d ON s.doctor_id=d.doctor_id
            JOIN departments dep ON d.department_id=dep.department_id
            WHERE a.patient_id=? ORDER BY a.appointment_id''',(patient_id,))]


def create_conversation(patient_id):
    with connect_db() as db:
        return db.execute('INSERT INTO conversations(patient_id) VALUES (?)',(patient_id,)).lastrowid


def end_conversation(session_id):
    with connect_db() as db:
        db.execute('UPDATE conversations SET ended_at=CURRENT_TIMESTAMP WHERE session_id=?',(session_id,))


def add_service_request(patient_id, request_type, description):
    with connect_db() as db:
        rid = db.execute('INSERT INTO service_requests(patient_id,request_type,description) VALUES (?,?,?)',(patient_id,request_type,description)).lastrowid
        return result(True,'Request saved for staff review; staff notification is not implemented.',request_id=rid)


def log_action(session_id, action, response):
    with connect_db() as db:
        db.execute('INSERT INTO action_logs(session_id,action_type,result,details) VALUES (?,?,?,?)',(session_id,action,'Success' if response['success'] else 'Failure',response['message']))


def show(rows):
    for row in rows:
        print(' | '.join(f'{k}: {v}' for k,v in row.items()))
    if not rows:
        print('No records found.')


def choose_slot():
    show(list_departments())
    department_id = int(input('Enter department ID: '))
    doctors = list_doctors(department_id)
    show(doctors)
    if not doctors:
        raise ValueError('No doctors found.')
    doctor_id = int(input('Enter doctor ID: '))
    if doctor_id not in [d['doctor_id'] for d in doctors]:
        raise ValueError('Choose a doctor from this department.')
    slots = available_slots(doctor_id)
    show(slots)
    if not slots:
        raise ValueError('No available slots.')
    slot_id = int(input('Enter slot ID: '))
    if slot_id not in [s['slot_id'] for s in slots]:
        raise ValueError('Choose a displayed slot.')
    return slot_id


def main():
    create_tables()
    seed_data()
    print('\n===== MULTISPECIALITY HOSPITAL (DEMO) =====')
    patient_id = add_patient('Demo Patient','0000000002','demo@example.com')
    session_id = create_conversation(patient_id)
    try:
        while True:
            print('\n1. View departments\n2. View doctors\n3. Book appointment\n4. View appointments\n5. Cancel appointment\n6. Reschedule appointment\n7. Save service request\n0. Exit')
            choice = input('Enter choice: ').strip()
            try:
                if choice == '0':
                    break
                elif choice == '1':
                    show(list_departments())
                elif choice == '2':
                    show(list_departments())
                    show(list_doctors(int(input('Enter department ID: '))))
                elif choice == '3':
                    response = book_appointment(patient_id,choose_slot())
                elif choice == '4':
                    show(view_appointments(patient_id))
                elif choice == '5':
                    show(view_appointments(patient_id))
                    response = cancel_appointment(patient_id,int(input('Appointment ID: ')))
                elif choice == '6':
                    show(view_appointments(patient_id))
                    aid = int(input('Appointment ID: '))
                    response = reschedule_appointment(patient_id,aid,choose_slot())
                elif choice == '7':
                    response = add_service_request(patient_id,input('Request type: '),input('Demo description: '))
                else:
                    print('Invalid choice.')
                if choice in ('3','5','6','7'):
                    print(response)
                    log_action(session_id,{'3':'Booking','5':'Cancellation','6':'Rescheduling','7':'Service request'}[choice],response)
            except (ValueError,sqlite3.Error) as error:
                print('Unable to complete request:',error)
    finally:
        end_conversation(session_id)


if __name__ == '__main__':
    main()
