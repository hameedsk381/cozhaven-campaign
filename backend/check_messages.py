import sqlite3
conn = sqlite3.connect('c:/Users/cogni/campagn/backend/campaign.db')
cursor = conn.cursor()
cursor.execute("SELECT status, count(*) FROM message GROUP BY status")
print(cursor.fetchall())
conn.close()
