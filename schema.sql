CREATE TABLE IF NOT EXISTS workshops (id INTEGER PRIMARY KEY, title TEXT NOT NULL, room TEXT NOT NULL, capacity INTEGER NOT NULL CHECK(capacity >= 0));
CREATE TABLE IF NOT EXISTS bookings (id INTEGER PRIMARY KEY AUTOINCREMENT, student_name TEXT NOT NULL, workshop_id INTEGER NOT NULL REFERENCES workshops(id));
INSERT OR IGNORE INTO workshops VALUES (1,'Podcast Recording','Studio A',2),(2,'Portrait Photography','Lab 2',1),(3,'Digital Illustration','Lab 4',0);
