# SchoolStore - User Flow

## 1. System Users

The system's planned account roles are `CUSTOMER`, `SALES`, and `ADMIN`. They use the existing `User` account concept. Authentication and role enforcement are not implemented yet.

---

# 2. Customer Flow

## 2.1 Visit Website

Customer opens the SchoolStore website.

The landing page will display:

- Store name and branding
- Search bar
- Product categories
- Featured products
- Shop by School
- Available products
- Contact / WhatsApp option
- Login / Register option

Public visitors can view the simple homepage and About information. Customers must log in before opening product or category details. Login will also be required for reservation, demand-request, and other account-specific actions. These access rules are requirements; the related pages and authentication are not implemented yet.

---

## 2.2 Browse Products

Customer can browse products through:

### Categories

- Uniforms
- Books
- Footwear
- Stationery
- School Accessories

### School

Customer can select a school and see products associated with that school.

Example:

Select School
→ ABC Public School
→ View Products
→ Uniforms
→ Books
→ Shoes
→ Stationery

### Search

Customer can search using product names or relevant keywords.

Example:

"Class 8 Science Book"

or

"Black School Shoes"

---

# 3. Product Details Flow

Customer selects a product.

The product page displays:

- Product name
- Product images
- Description
- Price
- School
- Category
- Available variants
- Stock availability
- Ratings and reviews

Example:

Product: Black School Shoes

Size 5 → 4 available  
Size 6 → 2 available  
Size 7 → Out of Stock  
Size 8 → 6 available

Customer selects the required size and quantity.

---

# 4. Available Product Flow

If the selected variant is available:

Customer selects:

Size → Quantity → Add to Reservation Cart

Example:

Black School Shoes  
Size: 6  
Quantity: 1

The item is added to the customer's reservation cart.

The cart displays:

- Product
- Variant / Size
- Quantity
- Price
- Subtotal
- Availability

Customer can:

- Increase quantity
- Decrease quantity
- Remove item
- Continue browsing
- Proceed with reservation

---

# 5. Reservation Flow

Customer clicks:

"Reserve Items"

If the customer is not logged in:

→ Redirect to Login / Register

After authentication:

→ Return customer to reservation process.

Before creating the reservation, the backend checks inventory again.

This is important because stock may have changed while the customer was browsing.

If sufficient inventory is available:

→ Reservation is created.

The customer receives a reservation ID.

Example:

Reservation ID: RES-1042

Status:

PENDING

The shopkeeper can then review the reservation.

---

# 6. Reservation Status Flow

Reservation lifecycle:

PENDING
↓
CONFIRMED
↓
READY_FOR_PICKUP
↓
COLLECTED

Other possible states:

CANCELLED

EXPIRED

The customer can view the current status from:

My Account
→ My Reservations
→ Reservation Details

---

# 7. Last Available Item Scenario

Example:

School Shoes  
Size 7  
Available Quantity: 1

Customer A attempts to reserve:

Quantity: 1

At approximately the same time, Customer B also attempts to reserve:

Quantity: 1

The backend must not allow both customers to reserve the same physical unit.

The server must verify inventory while creating the reservation.

Only one reservation should succeed.

The other customer should receive a message such as:

"Sorry, this item has just become unavailable."

This scenario will later be handled using database transactions and safe inventory updates.

---

# 8. Out-of-Stock Product Flow

If a selected variant has:

Available Quantity = 0

The normal reservation button will not be available.

Instead, the customer sees:

"Currently Out of Stock"

and:

"Request Restock"

Customer selects the quantity required.

Example:

School Shoes  
Size: 7  
Required Quantity: 2

Customer clicks:

Request Restock

A demand request is created.

---

# 9. Demand Tracking Flow

Demand requests are stored in the system.

Example:

School Shoes - Size 7

Customer A → 2 required  
Customer B → 1 required  
Customer C → 2 required

Total Demand:

5 units

The admin dashboard can use this information to show:

High Demand Products

School Shoes - Size 7
Current Stock: 0
Requested Quantity: 5

This helps the shopkeeper make restocking decisions.

---

# 10. Restocking Flow

Admin adds new inventory.

Example:

School Shoes - Size 7

Previous Stock: 0

New Stock Added: 10

New Available Stock: 10

Customers who previously requested this variant can later receive a restock notification.

Notification functionality may initially use email and can later be expanded to WhatsApp.

---

# 11. Reservation Cancellation Flow

Customer opens:

My Reservations

and selects an eligible reservation.

Customer clicks:

Cancel Reservation

If cancellation is allowed:

→ Reservation status becomes CANCELLED.

Any inventory held by that reservation becomes available again.

Example:

Before cancellation:

Physical Stock: 5  
Reserved: 2  
Available: 3

Customer cancels reservation of 1 unit.

After cancellation:

Physical Stock: 5  
Reserved: 1  
Available: 4

---

# 12. Reservation Expiry Flow

Reservations should not hold products indefinitely.

Each reservation will have an expiry time.

Example:

Reservation created:
10 November, 2:00 PM

Reservation expires:
11 November, 2:00 PM

If the customer does not collect the product within the allowed reservation period and the reservation is eligible for expiry:

→ Reservation becomes EXPIRED.

Reserved inventory is released.

The product becomes available to other customers again.

The exact reservation duration will be configurable according to shop policy.

---

# 13. Customer Account

Customer dashboard will contain:

## Profile

- Name
- Email
- Phone number

## My Reservations

Displays:

- Reservation ID
- Date
- Products
- Total
- Current status

## My Requests

Displays products for which the customer requested restocking.

## Reviews

Customer can manage eligible reviews.

---

# 14. Review Flow

After an eligible purchase/reservation has been collected, the customer can provide:

- Rating
- Review text

Example:

Rating: 5/5

"Correct size was available and the reservation process was easy."

Reviews will be associated with the customer and product.

---

# 15. Admin Login Flow

Admin accesses the secure admin area.

Admin authentication and authorization will be required.

Normal customers must not be able to access admin routes.

---

# 16. Admin Dashboard

The dashboard will display important information such as:

- Total products
- Pending reservations
- Confirmed reservations
- Ready-for-pickup reservations
- Low-stock products
- Out-of-stock products
- Customer demand requests

Example:

Pending Reservations: 8

Ready for Pickup: 5

Low Stock Products: 12

Out-of-Stock Requests: 27

---

# 17. Admin Product Management Flow

Admin can:

- Add product
- Edit product
- Disable product
- Add product images
- Assign category
- Assign school
- Set price
- Create product variants
- Update inventory

Products should normally be disabled/archived instead of permanently deleting important historical data.

---

# 18. Admin Inventory Flow

Admin selects:

Inventory

The system displays products and their variants.

Example:

Black School Shoes

Size 5 → 8 units  
Size 6 → 4 units  
Size 7 → 0 units  
Size 8 → 7 units

Admin can update stock when new inventory arrives.

---

# 19. Admin Reservation Flow

Admin opens:

Reservations

Admin can view:

- Reservation ID
- Customer
- Products
- Quantity
- Reservation date
- Expiry
- Status

Admin can perform appropriate status changes.

Example:

PENDING
→ CONFIRMED
→ READY_FOR_PICKUP
→ COLLECTED

---

# 20. Admin Demand Flow

Admin opens:

Demand Requests

Products can be ranked according to customer demand.

Example:

1. School Shoes Size 7 → 18 units requested
2. Class 8 Book Set → 12 units requested
3. School Shirt Size 32 → 9 units requested

This information helps the shopkeeper determine which products should be reordered first.

---

# 21. Security Rules

The system must enforce the following:

- Passwords must never be stored as plain text.
- Customers cannot access admin functionality.
- Customers cannot modify another customer's reservation.
- Product stock cannot become negative.
- Reservation quantities must be validated by the backend.
- Prices used for reservations must be verified by the backend.
- User input must be validated.
- Protected API routes require authentication.
- Sensitive credentials must be stored using environment variables.

---

# 22. Overall System Flow

Customer
↓
Browse Products
↓
Select Product
↓
Select Variant / Quantity
↓
Check Availability

If Available:
↓
Add to Reservation Cart
↓
Login / Register if required
↓
Backend Rechecks Inventory
↓
Create Reservation
↓
Admin Confirms
↓
Ready for Pickup
↓
Customer Collects
↓
Reservation Completed

If Not Available:
↓
Request Restock
↓
Demand Stored
↓
Admin Sees Demand
↓
Admin Restocks Product
↓
Product Becomes Available
↓
Customer Can Be Notified
