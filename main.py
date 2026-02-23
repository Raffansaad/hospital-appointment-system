from flask import Flask, render_template, request, redirect, url_for
import sqlite3

app = Flask(__name__)

# Create Database
def init_db():
    conn = sqlite3.connect("hospital.db")
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS appointments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            age INTEGER NOT NULL,
            gender TEXT NOT NULL,
            doctor TEXT NOT NULL,
            date TEXT NOT NULL
        )
    """)
    conn.commit()
    conn.close()

init_db()

# Home Page
@app.route('/')
def home():
    return render_template("index.html")

# Book Appointment
@app.route('/book', methods=['GET', 'POST'])
def book():
    if request.method == 'POST':
        name = request.form['name']
        age = request.form['age']
        gender = request.form['gender']
        doctor = request.form['doctor']
        date = request.form['date']

        conn = sqlite3.connect("hospital.db")
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO appointments (name, age, gender, doctor, date)
            VALUES (?, ?, ?, ?, ?)
        """, (name, age, gender, doctor, date))
        conn.commit()
        conn.close()

        return redirect(url_for('view'))

    return render_template("book.html")

# View Appointments
@app.route('/view')
def view():
    conn = sqlite3.connect("hospital.db")
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM appointments")
    data = cursor.fetchall()
    conn.close()

    return render_template("view.html", appointments=data)

if __name__ == "__main__":
    app.run(debug=True)