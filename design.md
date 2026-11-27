
A)

User Interface: yaene chu ha yshouf l user

The application will have one main page divided into 3 sections:

Workshop List: At the top of the page, fi dropdown list where the student can see and select any workshop, even if it is full.
Workshop Details: Below the dropdown, bas l student yna2e workshop, byechouf l title, room, total capacity and remaining available seats.
Booking Form:At the bottom, fi text field with "Enter your name" as placeholder, w ta7ta a Book button to submit the booking. Below the button, fi message area to display confirmation or error messages.

Requirements:

- The student selects a workshop, enters their name and clicks on Book.

- Iza fi available seats, the booking will succeed, a unique booking reference will appear, w the available seats will decrease by one.

- Iza l workshop full, an error message will appear.

- Iza two students tried to book the last seat, only one booking will succeed ta ma ysir double booking.

All bookings will be saved in a database hiye ta eza l server went down, ma ne5sar l data w klchi byetsayav fiya.

heda bi bayin bass nfut aa http://localhost:3000

Amma kermlak enta as admin : Admin Page (/admin)


- The admin page will be accessed directly through the URL.

- At the top, fi title "Workshop Bookings".

- Below the title, fi dropdown la l admin yna2e l workshop.

- Under the dropdown, fi table containing the booking references and the names of the students who will attend.

- Fi kamen total number of bookings and remaining available seats.

- Fi Refresh button above the table ta l admin ychouf the latest bookings.

details : 
The student can view all available workshops, hatta law l workshop full.
Bas yna2e workshop, byousal lal information about the room wel remaining seats.
The student enters their name and clicks on Book.
Eza fi available seatys, the booking will be confirmed, and the number of available seats will automatically decrease.
Eza l workshop full, the system will display an error message.
Eza two students tried to book the last seat, only one booking will succeed,li houwe the first submit ta ma ysir fi double booking. 
so it will rfeplace this papersheet that does not have a synced data correctly
All bookings will be stored in a database where the data will be saved to store the daya if the server went down



 b)we will need 3 end points for the students and 1 extra for the admin 

- The first endpoint is a GET request, `/api/workshops`, ta njib kel l workshops from the database, even if they are full.

- The second endpoint is also a GET request, `/api/workshops/:id`. Bas l student yna2e workshop, mneba3at l ID through the URL la njib l workshop details, including the room and the remaining available seats.

- The third endpoint is a POST request, `/api/workshops/:id/bookings`. Hone mneba3at l student name through the request body and the workshop ID through the URL. The server validates the name, checks if the workshop exists, and verifies if there are available seats.



iza everything is valid, the server creates a booking, returns a unique booking reference with status 201 and updates the available seats.

iza l name invalid, mnerja3 status 400. Eza l workshop doesn't exist, mnerja3 404. Eza l workshop full, mnerja3 409.

The most important point is that we check availability again on the server before creating the booking, la2anno fi ehtimel two students ykouno 3am ychoufo the same available seat. The availability check and booking must be done atomically to prevent double booking.

We don't need PUT or DELETE endpoints la2anno the customer didn't request updating or cancelling bookings.


- The fourth endpoint is a GET request, `/api/workshops/:id/bookings`. This endpoint will be used on the admin page.

Bas l admin yna2e workshop from the dropdown, mneba3at l workshop ID through the URL la njib kel l bookings from the database.

The server will return the booking references, student names, total number of bookings and remaining available seats.

Iza l workshop exists, mnerja3 status 200 with all the information. Iza l workshop doesn't exist, mnerja3 status 404.

Iza ma fi bookings, the server will return an empty bookings list.

Bas l admin yaemil  Refresh, mne3mol the same GET request again ta ychouf the latest bookings without refreshing the whole page.





