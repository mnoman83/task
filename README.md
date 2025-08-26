Task Manager API (Yii2)

A simple RESTful Task API built with Yii2, supporting CRUD operations, authentication, filtering, and JSON responses with proper HTTP status codes. Includes a minimal frontend for demonstration.

Table of Contents

Requirements

Installation

Database Setup

API Endpoints

Authentication

Frontend Usage

HTTP Status Codes

Filters and Sorting

Example Requests

License

Requirements

PHP >= 8.0

Yii2 Framework (Basic or Advanced template)

MySQL / MariaDB

Composer

Web server (Apache/Nginx) with PUT/DELETE enabled

Installation

Clone the repository:

git clone <repository-url>
cd project-root


Install dependencies:

composer install


Configure database in config/db.php:

return [
    'class' => 'yii\db\Connection',
    'dsn' => 'mysql:host=localhost;dbname=task_api',
    'username' => 'root',
    'password' => '',
    'charset' => 'utf8',
];


Run migrations to create tables:

yii migrate

Database Setup

User table:

Column	Type	Notes
id	PK	Auto-increment
username	string	Unique
password_hash	string	Password hash
auth_key	string	For Yii auth
access_token	string	API token
created_at	timestamp	Auto
updated_at	timestamp	Auto

Task table:

Column	Type	Notes
id	PK	Auto-increment
title	string	Required
description	text	Optional
status	integer	0 = pending, 1 = completed
created_at	timestamp	Auto
updated_at	timestamp	Auto
API Endpoints
Method	Endpoint	Description
GET	/tasks	List all tasks
GET	/tasks/{id}	Get task by ID
POST	/tasks	Create a new task
PUT	/tasks/{id}	Update a task
DELETE	/tasks/{id}	Delete a task
Authentication

Use Bearer Token Authentication.

Each user has an access_token.

Include in request headers:

Authorization: Bearer <access_token>

Frontend Usage

Located in /frontend/index.html

Features:

List tasks with title, status, created date

Create task via form

Delete task via button

Filter tasks by status

Toggle task status (Pending ↔ Completed)

Setup:

Place /frontend in /web folder.

Open index.html in browser.

Replace TOKEN in main.js with a valid access_token.

HTTP Status Codes
Status	Meaning
200	OK / Success
201	Created
400	Bad Request
422	Validation errors
404	Not Found
Filters and Sorting

Filter by status: /tasks?status=0

Filter by title: /tasks?title=meeting

Sort by created_at: /tasks?sort=-created_at

Pagination: /tasks?page=2&per-page=5

Example Requests

List Tasks:

curl -X GET http://localhost/tasks \
-H "Authorization: Bearer <token>"


Create Task:

curl -X POST http://localhost/tasks \
-H "Authorization: Bearer <token>" \
-H "Content-Type: application/json" \
-d '{"title":"New Task","status":0}'


Update Task:

curl -X PUT http://localhost/tasks/1 \
-H "Authorization: Bearer <token>" \
-H "Content-Type: application/json" \
-d '{"status":1}'


Delete Task:

curl -X DELETE http://localhost/tasks/1 \
-H "Authorization: Bearer <token>"

License

MIT License © [Your Name]

This README provides all the instructions for setup, API usage, authentication, frontend demo, filters, and HTTP status codes in a single place