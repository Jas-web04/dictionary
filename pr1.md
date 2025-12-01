
---

# 1) RentEasy — Property Rental & Applications

**Goal:** A platform where landlords list properties and tenants apply, message, and sign/decline rental offers.

**Core models**

* `User` (extend `AbstractUser` with role: LANDLORD/TENANT, avatar)
* `Property` (landlord FK, title, address, city, price\_per\_month, bedrooms, bathrooms, amenities JSON, status: DRAFT/PUBLISHED)
* `PropertyPhoto` (property FK, image, is\_cover)
* `Application` (property FK, tenant FK, message, status: PENDING/SHORTLISTED/REJECTED/APPROVED, timestamps)
* `Conversation` / `Message` (between landlord & applicant)
* `Favorite` (tenant FK, property FK)
* `ViewingRequest` (property FK, tenant FK, datetime, status)

**Key URLs & views**

* `/` – recent listings, filter by city/price/bedrooms (CBV `ListView`)
* `/p/<slug:property_slug>/` – property detail + apply/favorite (FBV or CBV)
* `/dashboard/landlord/` – manage listings, applications, viewing requests (CBV mixins + permission)
* `/dashboard/tenant/` – applications, favorites, messages
* `/messages/<int:conversation_id>/` – messaging thread (AJAX fetch/poll)

**Business rules**

* Landlords only manage their own properties.
* Tenants can submit one active application per property.
* Property auto-slug from title; cover photo required before publish.

**Must-haves**

* Search & filters, pagination
* Photo uploads (use `ImageField` + Pillow)
* Applications workflow with status changes
* Simple messaging (text only, unread count)

**Stretch**

* Saved searches + email digest
* Map view (static map image first)
* Viewing slot calendar

**Quick wireframes**

```
[Home / Listings]
+---------------------------------------------------+
| [Logo]  [Search box: City, Min-Max Price, Beds]   |
| [Filters]  [Newest] [Price ↑↓] [Beds]             |
| [Card] Cover | Title | Price | City | ♥ Favorite  |
| [Card] …                                         |
|                 [< Prev] 1 2 3 [Next >]           |
+---------------------------------------------------+

[Property Detail]
+-----------------------+---------------------------+
| [Cover image] [Thumbs]| Title, Price, Address     |
|                       | Bedrooms, Amenities       |
|                       | [Apply] [♥ Save]          |
|                       | [Message Landlord]        |
+-----------------------+---------------------------+
```

**UI inspiration (Dribbble)**

* Property search/listing & cards (Zoopla redesign vibe). ([Dribbble][1])

---

# 2) MedMeet — Clinic Appointment Scheduling

**Goal:** Patients book appointments with doctors; clinic staff manage slots, cancellations, and patient notes.

**Core models**

* `User` (role: DOCTOR/PATIENT/STAFF)
* `DoctorProfile` (specialty, bio, fee)
* `AppointmentSlot` (doctor FK, start, end, is\_booked)
* `Appointment` (slot FK, patient FK, status: BOOKED/CANCELLED/DONE, reason)
* `Prescription` (appointment FK, notes, attachments optional)
* `Review` (patient FK, doctor FK, rating, comment)

**Key URLs & views**

* `/doctors/` – list + specialty filter
* `/d/<slug:doctor>/` – doctor profile + calendar (slot grid)
* `/book/<int:slot_id>/` – POST to book (CSRF, permission)
* `/dashboard/doctor/` – today’s schedule, mark done, add notes
* `/dashboard/patient/` – upcoming, cancel, prescriptions
* `/admin/slots/bulk/` – form to generate slots (date range)

**Business rules**

* One patient per slot; double booking prevented with DB constraint + atomic transaction.
* Patients can cancel up to N hours before start.

**Must-haves**

* Slot grid UI, server-side pagination
* Email-like notifications using Django messages (or console email)

**Stretch**

* iCal export; SMS mock

**Quick wireframes**

```
[Doctor Profile + Calendar]
Dr. Jane (Cardio)  ★4.9  Fee: ₦15,000
[ Mon ] [ Tue ] [ Wed ] ...
  09:00 [Book]  09:30 [Booked]  10:00 [Book]
[ Reviews ] [About Doctor]
```

**UI inspiration (Dribbble)**

* Appointment dashboards & calendars (clean scheduling patterns). ([Dribbble][2])

---

# 3) GigHub — Freelance Micro-Services Marketplace

**Goal:** Clients post small gigs; freelancers bid, deliver, and get rated.

**Core models**

* `User` (role: CLIENT/FREELANCER, skills tags)
* `Gig` (client FK, title, category, budget\_min/max, description, status OPEN/ASSIGNED/CLOSED)
* `Bid` (gig FK, freelancer FK, amount, days, cover\_letter, status)
* `Order` (gig FK, freelancer FK, agreed\_amount, milestones JSON, status)
* `Attachment` (generic FK to Gig/Order)
* `Conversation` / `Message` (client↔freelancer)
* `Review` (by client on freelancer; optional reverse)

**Key URLs & views**

* `/gigs/` – list, search, filter by category/budget
* `/g/<slug:gig>/` – detail + place bid
* `/dashboard/client/` – post/edit gigs, pick bid, manage orders
* `/dashboard/freelancer/` – bids, awarded orders, delivery upload
* `/orders/<int:id>/delivery/` – upload zip/text, mark delivered

**Business rules**

* Client awards exactly one active bid; others auto-declined.
* Reviews allowed only after `Order.status == CLOSED`.

**Must-haves**

* Full CRUD on gigs & bids
* Messaging with unread counts
* Basic reputation display

**Stretch**

* Escrow wallet mock (no real payments)
* Saved searches & alerts

**Quick wireframes**

```
[Gigs List]
| Search [________]  Category [▼]  Budget [min-max]  |
------------------------------------------------------
| Title    | Budget | Bids | Posted | [ View ]       |
| Landing… | ₦200k  |  7   | 2d ago | [ View ]       |
```

**UI inspiration (Dribbble)**

* Freelance marketplace & hiring platform UIs (clear list/detail patterns). ([Dribbble][3])

---

# 4) TrackStack — Issue Tracker / Kanban

**Goal:** Teams create projects, add issues, track status across a Kanban board with comments and labels.

**Core models**

* `Project` (name, key, owner FK, members M2M)
* `Issue` (project FK, title, description, type BUG/TASK/STORY, priority LOW…CRITICAL, status BACKLOG/IN\_PROGRESS/REVIEW/DONE, assignee FK, story\_points)
* `Label` (name, color) M2M to `Issue`
* `Comment` (issue FK, author FK, body)
* `Attachment` (issue FK, file)
* `ActivityLog` (issue FK, verb, meta JSON)

**Key URLs & views**

* `/projects/` – user’s projects
* `/p/<key>/board/` – Kanban board (drag or simple status change form)
* `/p/<key>/issues/<int:id>/` – issue detail, comments, history
* `/p/<key>/issues/new/` – create issue (ModelForm, validation)

**Business rules**

* Only members see a project; owner manages membership.
* Status transitions logged in `ActivityLog`.

**Must-haves**

* Server-side filtering (status, assignee, label)
* Pagination on backlog
* Email (console) on assignment

**Stretch**

* CSV export of issues
* Velocity chart (simple counts per sprint)

**Quick wireframes**

```
[Kanban Board]
| Backlog          | In Progress     | Review          | Done          |
| [ISS-12] ...     | [ISS-7] ...     | [ISS-2] ...     | [ISS-1] ...   |
(Click card => right-side drawer: details, comments)
```

**UI inspiration (Dribbble)**

* Issue tracker/kanban dashboards (cards, columns, clean status chips). ([Dribbble][4])

---

# 5) MealMind — Recipe Hub & Meal Planner

**Goal:** Users create recipes, plan a weekly menu, and auto-generate shopping lists.

**Core models**

* `Recipe` (author FK, title, slug, description, cook\_time\_min, calories, is\_public)
* `Ingredient` (name, unit) + through `RecipeIngredient` (recipe FK, ingredient FK, quantity)
* `Tag` (name) M2M to recipe
* `MealPlan` (user FK, week\_start\_date) + `MealItem` (plan FK, day, meal\_type, recipe FK)
* `Favorite` (user FK, recipe FK)
* `ShoppingList` (plan FK, items JSON or normalized lines)

**Key URLs & views**

* `/recipes/` – list + search, filters (tags, time)
* `/r/<slug>/` – detail with ingredients & steps
* `/planner/` – weekly grid; add recipes to days (POST forms)
* `/shopping-list/<int:plan_id>/` – combined ingredients (group by item/unit)

**Business rules**

* Only author edits recipes; public recipes visible to all.
* Shopping list sums quantities of same ingredient/unit.

**Must-haves**

* Image upload for recipes
* Tag filtering & pagination
* Favorites

**Stretch**

* Import recipe from URL (paste & parse)
* Nutritional totals per day

**Quick wireframes**

```
[Planner]
Mon  Tue  Wed  Thu  Fri  Sat  Sun
L   [ + ] ...
D   [ + ] ...
(Click + opens recipe picker modal/list)
```

**UI inspiration (Dribbble)**

* Meal planner & recipe UI patterns (cards, calendars, filters). ([Dribbble][5])

---



# 6) **EduShare — Online Learning Portal**

**Goal:** A platform where instructors upload courses, lessons, and materials; students enroll, watch, and track progress.

**Core models**

* `User` (role: INSTRUCTOR/STUDENT)
* `Course` (title, description, instructor FK, category, is\_published)
* `Lesson` (course FK, title, video/file, order, duration)
* `Enrollment` (student FK, course FK, progress, date)
* `Comment` (lesson FK, user FK, text, created\_at)
* `Certificate` (student FK, course FK, issue\_date)

**URLs & views**

* `/courses/` – list + filter by category
* `/c/<slug:course>/` – course detail + enroll button
* `/lesson/<int:id>/` – lesson player + progress tracker
* `/dashboard/instructor/` – manage courses & lessons
* `/dashboard/student/` – enrolled courses, certificates

**Business rules**

* Students must enroll before accessing lessons.
* Progress tracked per lesson view.
* Certificate generated when course progress = 100%.

**Wireframe**

```
[Course List]
--------------------------------
[Card] Thumbnail | Title | Enroll
[Card] ...
```

**UI inspiration (Dribbble)**

* Modern e-learning dashboards & video course UIs.

---

# 7) **Blogify — Multi-Author Blog Platform**

**Goal:** Multi-user blogging site with posts, categories, comments, and tags.

**Core models**

* `User` (author FK for posts)
* `Post` (title, slug, content, author FK, category FK, published\_date, status draft/published)
* `Category` (name, slug)
* `Tag` (M2M with Post)
* `Comment` (post FK, user FK, body, created\_at, approved)

**URLs & views**

* `/` – homepage with recent posts
* `/p/<slug>/` – single post + comments
* `/category/<slug>/` – posts by category
* `/author/<username>/` – posts by author
* `/dashboard/` – CRUD posts, approve comments

**Business rules**

* Only author can edit/delete own post.
* Comment must be approved by author.

**Wireframe**

```
[Homepage]
-------------------------------------------------
[Post Thumbnail] Title
Excerpt...
[Read More]
-------------------------------------------------
```

**UI inspiration (Dribbble)**

* Clean blog layouts with category tabs and featured sections.

---

# 8) **Eventa — Event Booking System**

**Goal:** Organizers create events, users RSVP/book tickets, and events are searchable by date/location.

**Core models**

* `User` (role: ORGANIZER/ATTENDEE)
* `Event` (organizer FK, title, description, location, start\_time, end\_time, capacity, cover\_image)
* `Ticket` (event FK, attendee FK, ticket\_number, status, issued\_at)
* `Category` (Music, Tech, Workshop, etc.)
* `Review` (event FK, attendee FK, rating, comment)

**URLs & views**

* `/events/` – list, filter by category/date
* `/e/<slug>/` – event detail + register/book ticket
* `/dashboard/organizer/` – manage events, view attendees
* `/dashboard/attendee/` – my tickets, reviews

**Business rules**

* Prevent overbooking beyond event capacity.
* Ticket is unique per user per event.

**Wireframe**

```
[Event List]
-------------------------------------------------
| Cover Image | Title   | Date | Location | [Book]
-------------------------------------------------
```

**UI inspiration (Dribbble)**

* Event booking & ticketing UIs (cards, RSVP buttons, calendars).

---

# 9) **ShopCart — Mini E-commerce Store**

**Goal:** Users browse products, add to cart, checkout, and track orders.

**Core models**

* `User`
* `Product` (name, price, description, stock, category FK, image)
* `Category` (name, slug)
* `Cart` (user FK, created\_at)
* `CartItem` (cart FK, product FK, quantity)
* `Order` (user FK, cart snapshot JSON, status: pending/paid/shipped)
* `Review` (product FK, user FK, rating, comment)

**URLs & views**

* `/products/` – browse products + filters
* `/p/<slug>/` – product detail + add to cart
* `/cart/` – cart summary (update/remove items)
* `/checkout/` – checkout form (mock payment)
* `/orders/` – user orders list

**Business rules**

* Stock decremented only when order marked paid.
* Cart auto-created per user.

**Wireframe**

```
[Product Grid]
-----------------------------------------
| Image | Name | ₦Price | [Add to Cart] |
-----------------------------------------
```

[1]: https://dribbble.com/shots/15142870-Zoopla-Redesign-Property-Real-estate-search "Zoopla Redesign - Property / Real estate search by thewebsitewitch on Dribbble"
[2]: https://dribbble.com/tags/appointment-dashboard "Appointment Dashboard designs, themes, templates and downloadable graphic elements on Dribbble"
[3]: https://dribbble.com/tags/freelance-marketplace "Freelance Marketplace designs, themes, templates and downloadable graphic elements on Dribbble"
[4]: https://dribbble.com/tags/issue-tracker "Issue Tracker designs, themes, templates and downloadable graphic elements on Dribbble"
[5]: https://dribbble.com/tags/meal-planner "Meal Planner designs, themes, templates and downloadable graphic elements on Dribbble"
