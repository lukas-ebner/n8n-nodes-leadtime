# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2024-12-27

### Added

#### Core Features
- Initial release of n8n-nodes-leadtime
- 39 resources with 159 operations
- 12 dynamic dropdown methods for improved UX
- Cascading dropdowns (Project → Type → Status → Assignee)
- File upload support (multipart/form-data)
- Pagination with returnAll option
- Advanced JSON-based filtering
- ~95% coverage of Leadtime Public API

#### Resources

**Project Management:**
- Project (CRUD + Categories, Statuses, Phases)
- Project Documentation (Get articles)
- Project Journal (CRUD entries)
- Project Uploads (Get files)
- Project Documents (Get documents)

**Task Management:**
- Task (CRUD + Custom Fields)
- Task Comment (CRUD with status/assignee updates)
- Task Subtask (Add/Remove)
- Task Stack (Personal Kanban board)
- Task Pipeline (Team planning view)
- Task Pipeline Item (CRUD for planning)
- Task Product (Import products)
- Bulk Operations (Create/Update many tasks)

**Billing & Invoicing:**
- Invoice (16 operations: Get, Status updates, PDF download, Settings)
- Potential Invoice (Get/Update invoice drafts)

**People & Organizations:**
- Employee (CRUD)
- Team (CRUD)
- Contact (Get with filters)
- Organization (CRUD)
- Organization Member (CRUD)
- Organization Member Journal (CRUD)

**Time & Attendance:**
- Time Booking (CRUD for time tracking)
- Timetable (Get unified calendar)
- Attendance (Create/Update/Delete clock in/out)
- Vacation (Request, Approve, Decline, History, Stats)
- Employee Time Off (Vacation & Sick Days management)
- Overtime (Stats & Compensation)

**Analytics:**
- Insight (5 chart types: Project, Staff, Turnover, Goal, Workload)

**Administration:**
- Workspace (Details, Upload, Users, Search, Products)
- Product Catalog (CRUD with variants)
- Product Category (Get/Delete)
- Settings (Subscription, Basic, Company, Permissions)
- Roles (Get with permissions)
- VAT Rates (Get configuration)
- Task Settings (Custom Fields, Activities, Statuses, Types)
- Project Settings (Categories, Statuses, Phases, Support Contingents)

**Personal:**
- Account (Info, Employee Data)
- Journal (CRUD)
- Notification (Get with filters)

**Sales:**
- Sales (Get Estimates, Get Opportunities)

### Technical

- TypeScript strict mode
- Comprehensive error handling with type guards
- No duplicate array responses (i === 0 pattern)
- Full URLs for all API calls
- Conditional field display
- Data transformation (hours ↔ minutes, arrays, dates)
- Bearer Token authentication
- Test request for credential validation

---

## [Unreleased]

### Planned

- Webhook/Trigger node for real-time updates
- Batch file upload
- Additional chart customization options
- More bulk operations
- Enhanced error messages with retry logic

---

## Notes

For detailed API documentation, see the [Leadtime API Docs](https://leadtime.app/api/public/docs).

For complete implementation details, see [IMPLEMENTATION_OVERVIEW.md](./IMPLEMENTATION_OVERVIEW.md).

