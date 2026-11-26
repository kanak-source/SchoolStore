# SchoolStore

## 1. Project Overview

SchoolStore is a full-stack web application designed to digitize the inventory and reservation process of a local school-supply store.

The platform allows customers to browse school-related products such as uniforms, books, footwear, stationery, and accessories, check their current availability, and reserve required items before visiting the physical store.

The system also helps the shopkeeper understand customer demand for unavailable products and make better restocking decisions.

---

## 2. Problem Statement

Customers of local school-supply stores often need specific products such as:

- School uniforms
- Books
- Shoes
- Stationery
- School accessories

However, customers usually do not know whether a particular product, size, or quantity is currently available.

This creates several problems:

- Customers may travel to the shop only to discover that the required product is unavailable.
- A product may be sold to another customer before someone reaches the store.
- Shopkeepers have no structured way of tracking demand for out-of-stock products.
- Customers repeatedly need to call or visit the shop to check availability.
- Inventory and customer demand are difficult to manage manually.

---

## 3. Proposed Solution

SchoolStore will provide a digital platform where customers can:

- Browse available products online.
- Search and filter products.
- Browse products according to school.
- Check product and size-level availability.
- Select required quantities.
- Reserve available products.
- Request products that are currently unavailable.
- Track reservation status.
- Receive updates regarding reservations and restocking.
- Rate and review products.

The shopkeeper will receive an admin dashboard to manage products, inventory, reservations, schools, and customer demand.

---

## 4. Target Users

### Customer

Customers can:

- Create an account and log in.
- Browse products.
- Search and filter products.
- Browse products by school and category.
- Check stock availability.
- Select product variants such as size.
- Add products to a reservation cart.
- Reserve products.
- View and cancel reservations.
- Request out-of-stock products.
- Track reservation status.
- Submit ratings and reviews.

### Admin / Shopkeeper

The shopkeeper can:

- Securely log in to the admin dashboard.
- Add, update, and remove products.
- Upload product images.
- Manage schools and categories.
- Manage product sizes and variants.
- Update inventory.
- View customer reservations.
- Confirm or cancel reservations.
- Mark reservations as ready for pickup.
- Mark products as collected.
- View customer demand for unavailable products.
- Identify low-stock products.
- View basic inventory and demand analytics.

---

## 5. Main Product Categories

The initial system will support:

- Uniforms
- Books
- Footwear
- Stationery
- School Accessories

Additional categories can be added through the admin dashboard.

---

## 6. Core Features

### Product Management
Products will contain information such as:

- Product name
- Description
- Price
- Images
- Category
- School
- Product variants
- Stock quantity

### Inventory Management

Inventory will be maintained at the product-variant level.

For example:

School Shoes  
Size 6 - 5 available  
Size 7 - 0 available  
Size 8 - 3 available

### Product Reservation

Customers can reserve available products before visiting the physical store.

Reservation statuses will include:

- Pending
- Confirmed
- Ready for Pickup
- Collected
- Cancelled
- Expired

### Demand Requests

If a product or particular variant is unavailable, customers can submit a demand request.

The admin dashboard will aggregate these requests to show which products have the highest unmet demand.

### School-Based Browsing

Customers will be able to select a school and view products associated with that school.

### Search and Filtering

Products can be searched or filtered using information such as:

- Product name
- School
- Category
- Availability
- Price

### Reviews and Ratings

Customers will be able to provide ratings and reviews for eligible products.

---

## 7. Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js
- TypeScript

### Database
- PostgreSQL

### ORM
- Prisma

### Authentication
- JWT
- bcrypt

### Validation
- Zod

### Image Storage
- Cloudinary

### Version Control
- Git
- GitHub

---

## 8. MVP - Version 1

The first production-ready version will focus on:

1. Customer registration and login
2. Admin authentication
3. Product management
4. School management
5. Category management
6. Product variants and sizes
7. Inventory management
8. Product browsing
9. Search and filtering
10. Reservation cart
11. Product reservation
12. Reservation status tracking
13. Out-of-stock demand requests
14. Admin dashboard
15. Basic ratings and reviews

---

## 9. Future Scope

After the core system works successfully, future versions may include:

- WhatsApp notifications
- Email notifications
- Online payments
- Home delivery
- Advanced inventory analytics
- Demand forecasting
- Automatic low-stock alerts
- Sales analytics
- Multiple shop support
- Supplier management
- Personalized recommendations
- Mobile application

---

## 10. Project Goal

The goal of SchoolStore is not simply to create an e-commerce website.

The project aims to solve a real inventory and availability problem faced by local school-supply retailers and their customers.

The system will connect customer demand with shop inventory, reduce unnecessary store visits, improve the reservation process, and provide the shopkeeper with useful information for inventory and restocking decisions.

## 11. Database Foundation (Phase 1)

The existing `User` model supports `CUSTOMER`, `SALES`, and `ADMIN` roles. `Product` remains associated with zero or more `School` records, and `ProductVariant` remains the inventory unit with optional structured size, colour, and class/grade attributes. General products can remain unassigned to a school.

The schema includes store information, school houses, and a school dress-schedule structure. No weekday dress requirements are seeded until the school supplies the actual schedule. The development seed includes the Goyal Books and Dress store, THE BOHRAS GLOBAL SCHOOL, and its four supplied house names and colours.

`BookSet` represents a school's set for a class/grade, and `BookSetItem` references an existing product variant and required quantity. Full-set availability is derived from each item's `stockQuantity - reservedQuantity` and required quantity; it is not stored as a separate flag. No school book set is seeded because the actual book list is unknown.

These are database foundations only. Authentication, role enforcement, management APIs, customer pages, sales/admin dashboards, book-set UI, and dress-schedule UI are not implemented by this phase.
