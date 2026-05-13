import sqlite3

def migrate():
    conn = sqlite3.connect('campaign.db')
    cursor = conn.cursor()
    try:
        cursor.execute("ALTER TABLE campaign ADD COLUMN channel TEXT DEFAULT 'sms'")
        print("Column 'channel' added to 'campaign' table.")
    except sqlite3.OperationalError as e:
        if "duplicate column name" in str(e).lower():
            print("Column 'channel' already exists.")
        else:
            print(f"Error: {e}")
    conn.commit()
    conn.close()

if __name__ == "__main__":
    migrate()
