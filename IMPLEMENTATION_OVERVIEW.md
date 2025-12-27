# Leadtime n8n Community Node - Implementierungs-Übersicht

> **Stand:** Dezember 2024  
> **Version:** 0.1.0  
> **Leadtime API:** https://leadtime.app/api/public

---

## 📊 Statistik

- **Resources:** 39
- **Operations:** ~200
- **loadOptions Methoden:** 12
- **Zeilen Code:** ~14.800
- **API Coverage:** ~95% der Public API

---

## 🎯 Implementierte Resources

### 1. **Account** (3 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getInfo | `/account/info` | GET | Get current user info |
| getEmployeeData | `/account/employee/data` | GET | Get employee profile data |
| updateEmployeeData | `/account/employee/data` | POST | Update employee profile |

---

### 2. **Administration** (6 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getSubscriptionStatus | `/administration/subscription-status` | GET | Get subscription & billing info |
| getBasicSettings | `/administration/basic-settings` | GET | Get workspace settings |
| updateBasicSettings | `/administration/basic-settings` | PATCH | Update workspace settings |
| getCompanySettings | `/administration/company-settings` | GET | Get company master data |
| updateCompanySettings | `/administration/company-settings` | PATCH | Update company data |
| listPermissions | `/administration/permissions` | GET | Get all permissions |

---

### 3. **Attendance** (2 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| createOrUpdate | `/attendance` | POST | Create/update attendance record |
| delete | `/attendance` | DELETE | Delete attendance record |

---

### 4. **Contact** (1 Operation)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/contacts/grid` | GET | Get all contacts (pagination) |

---

### 5. **Employee** (5 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/employees/grid` | GET | Get all employees (pagination) |
| get | `/employees/{id}` | GET | Get employee details |
| create | `/employees` | POST | Create new employee |
| update | `/employees/{id}` | PATCH | Update employee |
| delete | `/employees/{id}` | DELETE | Soft delete employee |

---

### 6. **Employee Time Off** (11 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getFutureVacations | `/account/employee/vacations/future` | GET | Get future vacations |
| getVacationStats | `/account/employee/vacations/stats` | GET | Get vacation statistics |
| getVacationHistory | `/account/employee/vacations/history` | GET | Get vacation history |
| getVacationCompensation | `/account/employee/vacations/compensation` | GET | Get compensation history |
| requestVacation | `/account/employee/vacations/request` | POST | Submit vacation request |
| updateVacation | `/account/employee/vacations/{id}` | PUT | Update vacation request |
| cancelVacation | `/account/employee/vacations/{id}` | DELETE | Cancel vacation |
| getSickDays | `/account/employee/sick-days` | GET | Get sick days history |
| requestSickDays | `/account/employee/sick-days/request` | POST | Report sick days |
| updateSickDays | `/account/employee/sick-days/{id}` | PUT | Update sick days |
| deleteSickDays | `/account/employee/sick-days/{id}` | DELETE | Delete sick days |

---

### 7. **Insight** (5 Operations - Analytics)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getProjectChart | `/insights/project-chart` | GET | Project working hours analysis |
| getStaffChart | `/insights/staff-chart` | GET | Employee time tracking analysis |
| getTurnoverChart | `/insights/turnover-chart` | GET | Revenue analysis & forecast |
| getGoalChart | `/insights/goal-chart` | GET | Employee goal progress |
| getWorkloadChart | `/insights/workload-chart` | GET | Open task volumes analysis |

---

### 8. **Invoice** (16 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getNew | `/billing/invoices/new` | GET | Get new invoices |
| getPaid | `/billing/invoices/paid` | GET | Get paid invoices |
| getCanceled | `/billing/invoices/canceled` | GET | Get canceled invoices |
| getOverdue | `/billing/invoices/overdue` | GET | Get overdue invoices |
| get | `/billing/invoices/{id}` | GET | Get invoice details |
| delete | `/billing/invoices/{id}` | DELETE | Delete invoice |
| markAsPaid | `/billing/invoices/{id}/mark-as-paid` | POST | Mark as paid |
| markAsUnpaid | `/billing/invoices/{id}/mark-as-unpaid` | POST | Mark as unpaid |
| markAsSent | `/billing/invoices/{id}/mark-as-sent` | POST | Mark as sent |
| getContacts | `/billing/invoices/invoiceContacts/{projectId}` | GET | Get invoice contacts |
| markFirstReminderSent | `/billing/invoices/{id}/mark-first-reminder-as-sent` | POST | Mark 1st reminder sent |
| markSecondReminderSent | `/billing/invoices/{id}/mark-second-reminder-as-sent` | POST | Mark 2nd reminder sent |
| setContact | `/billing/invoices/setInvoiceContactId` | POST | Set invoice recipient |
| send | `/billing/invoices/sendInvoice` | POST | Send invoice via email |
| getSettings | `/billing/invoices/{id}/settings` | GET | Get invoice settings |
| updateSettings | `/billing/invoices/{id}/settings` | PATCH | Update invoice settings |
| getFileUrl | `/billing/invoices/{id}/file-url` | GET | Get PDF/XML download URL |

---

### 9. **Journal** (5 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/account/journal` | GET | Get journal entries (pagination) |
| create | `/account/journal` | POST | Create journal entry |
| update | `/account/journal` | PUT | Update journal entry (full) |
| patch | `/account/journal/{id}` | PATCH | Partial update |
| delete | `/account/journal/{id}` | DELETE | Delete entry |

---

### 10. **Notification** (1 Operation)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/account/notifications` | GET | Get notifications (pagination) |

---

### 11. **Organization** (6 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/organizations` | GET | Get all organizations |
| get | `/organizations/{id}` | GET | Get organization details |
| create | `/organizations` | POST | Create organization |
| update | `/organizations/{id}` | PUT | Full update |
| patch | `/organizations/{id}` | PATCH | Partial update |
| delete | `/organizations/{id}` | DELETE | Soft delete |

---

### 12. **Organization Member** (5 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/organizations/members` | GET | Get all members |
| get | `/organizations/members/{id}` | GET | Get member details |
| create | `/organizations/members` | POST | Create member |
| update | `/organizations/members/{id}` | PATCH | Update member |
| delete | `/organizations/members/{id}` | DELETE | Soft delete |

---

### 13. **Organization Member Journal** (5 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/organizations/members/journal` | GET | Get journal entries |
| get | `/organizations/members/journal/{id}` | GET | Get entry details |
| create | `/organizations/members/journal` | POST | Create entry |
| update | `/organizations/members/journal/{id}` | PATCH | Update entry |
| delete | `/organizations/members/journal/{id}` | DELETE | Delete entry |

---

### 14. **Overtime** (2 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getStats | `/account/overtime/stats` | GET | Get overtime statistics |
| getCompensationHistory | `/account/overtime/compensation-history` | GET | Get compensation history |

---

### 15. **Potential Invoice** (3 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/billing/potential-invoices` | GET | Get all potential invoices |
| get | `/billing/potential-invoices/{id}` | GET | Get potential invoice details |
| update | `/billing/potential-invoices/{id}` | PATCH | Update potential invoice |

**Note:** ID Format: `{type}::{projectId}::{dateFrom}::{dateTo}` (URL-encoded)

---

### 16. **Product Catalog** (5 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/administration/product-catalog` | GET | Get products (pagination) |
| get | `/administration/product-catalog/{id}` | GET | Get product details |
| create | `/administration/product-catalog` | POST | Create product |
| update | `/administration/product-catalog/{id}` | PUT | Update product |
| delete | `/administration/product-catalog/{id}` | DELETE | Soft delete product |

**Features:** Variants & Options support (JSON)

---

### 17. **Product Category** (3 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/administration/product-categories` | GET | Get all categories |
| get | `/administration/product-categories/{id}` | GET | Get category details |
| delete | `/administration/product-categories/{id}` | DELETE | Delete category |

---

### 18. **Project** (8 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/projects` | GET | Get projects (pagination) |
| get | `/projects/{id}` | GET | Get project details |
| create | `/projects` | POST | Create project |
| update | `/projects/{id}` | PATCH | Update project |
| delete | `/projects/{id}` | DELETE | Soft delete project |
| getCategories | `/projects/categories` | GET | Get project categories |
| getStatuses | `/projects/statuses` | GET | Get project statuses |
| getPhases | `/projects/phases` | GET | Get project phases |

---

### 19. **Project Documentation** (2 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/projects/documentation` | GET | Get documentation articles |
| get | `/projects/documentation/{id}` | GET | Get article details |

---

### 20. **Project Journal** (3 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/projects/journal` | GET | Get journal entries |
| create | `/projects/journal` | POST | Create journal entry |
| get | `/projects/journal/{id}` | GET | Get entry details |

---

### 21. **Project Upload** (2 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/projects/uploads` | GET | Get uploads |
| get | `/projects/uploads/{id}` | GET | Get upload details |

---

### 22. **Project Document** (1 Operation)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/projects/{projectId}/documents` | GET | Get project documents |

---

### 23. **Project Settings** (8 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getCategories | `/administration/project-settings/categories` | GET | Get all categories |
| getCategory | `/administration/project-settings/categories/{id}` | GET | Get category details |
| getStatuses | `/administration/project-settings/statuses` | GET | Get all statuses |
| getStatus | `/administration/project-settings/statuses/{id}` | GET | Get status details |
| getPhases | `/administration/project-settings/phases` | GET | Get all phases |
| getPhase | `/administration/project-settings/phases/{id}` | GET | Get phase details |
| getCustomFields | `/administration/project-settings/custom-fields` | GET | Get custom fields |
| getSupportContingents | `/administration/project-settings/support-contingents` | GET | Get support contingents |

---

### 24. **Role** (2 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/administration/roles` | GET | Get all roles |
| get | `/administration/roles/{id}` | GET | Get role with permissions |

---

### 25. **Sales** (2 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getEstimates | `/sales/estimates/grid` | GET | Get estimates (pagination) |
| getOpportunities | `/sales/opportunities` | GET | Get opportunities (pagination) |

---

### 26. **Task** (10 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| create | `/tasks` | POST | Create task |
| get | `/tasks/{identifier}` | GET | Get task details |
| getMany | `/tasks/bigPicture` | GET | Get tasks (by project) |
| update | `/tasks/{identifier}` | PATCH | Update task |
| delete | `/tasks/{identifier}` | DELETE | Delete task |
| getCustomFields | `/tasks/custom-fields` | GET | Get custom fields |
| bulkCreate | `/tasks/bulk` | POST | Create multiple tasks |
| bulkUpdate | `/tasks/bulk` | PATCH | Update multiple tasks |

**Features:** Dependent dropdowns (Project → Type → Status → Users)

---

### 27. **Task Comment** (4 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| create | `/tasks/{identifier}/comments` | POST | Add comment |
| getMany | `/tasks/{identifier}/comments` | GET | Get all comments |
| update | `/tasks/{identifier}/comments/{commentId}` | PATCH | Update comment |
| delete | `/tasks/{identifier}/comments/{commentId}` | DELETE | Delete comment |

**Features:** Status change, assignee change, time booking in one call

---

### 28. **Task Subtask** (2 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| add | `/tasks/{identifier}/subtasks` | POST | Add subtask |
| remove | `/tasks/{identifier}/subtasks/{subtaskId}` | DELETE | Remove subtask |

---

### 29. **Task Stack** (1 Operation)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| get | `/tasks/stack` | GET | Get personal task stack (Kanban) |

---

### 30. **Task Pipeline** (2 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| get | `/tasks/pipeline` | GET | Get team planning view |
| toggleStatus | `/tasks/pipeline/status` | POST | Activate/deactivate week |

---

### 31. **Task Pipeline Item** (3 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| create | `/tasks/pipeline/items` | POST | Plan task in pipeline |
| update | `/tasks/pipeline/items/{id}` | PATCH | Update planned task |
| delete | `/tasks/pipeline/items/{id}` | DELETE | Remove from pipeline |

---

### 32. **Task Product** (1 Operation)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| import | `/tasks/{identifier}/products` | POST | Import product to task |

---

### 33. **Task Settings** (4 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getCustomFields | `/administration/task-settings/custom-fields` | GET | Get custom fields |
| getActivities | `/administration/task-settings/activities` | GET | Get work activities |
| getStatuses | `/administration/task-settings/statuses` | GET | Get statuses |
| getTypes | `/administration/task-settings/types` | GET | Get task types |

---

### 34. **Team** (4 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/teams` | GET | Get all teams |
| get | `/teams/{id}` | GET | Get team details |
| create | `/teams` | POST | Create team |
| delete | `/teams/{id}` | DELETE | Delete team |

---

### 35. **Timetable** (1 Operation)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| get | `/time/timetable` | GET | Get employee timetable |

---

### 36. **Time Booking** (4 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/timebookings/timeGrid` | GET | Get time bookings (grid) |
| create | `/timebookings` | POST | Create time booking |
| update | `/timebookings/{id}` | PATCH | Update time booking |
| delete | `/timebookings/{id}` | DELETE | Delete time booking |

---

### 37. **Vacation** (5 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getPending | `/vacations/pending` | GET | Get pending requests |
| getUpcoming | `/vacations/upcoming` | GET | Get upcoming vacations |
| approve | `/vacations/{id}/approve` | POST | Approve request |
| decline | `/vacations/{id}/decline` | POST | Decline request |
| getHistory | `/vacations/history` | GET | Get vacation history |

---

### 38. **VAT Rate** (1 Operation)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getMany | `/administration/vat-rates` | GET | Get all VAT rates |

---

### 39. **Workspace** (6 Operations)
| Operation | Endpoint | Methode | Beschreibung |
|-----------|----------|---------|--------------|
| getDetails | `/workspace/details` | GET | Get workspace details |
| uploadFile | `/workspace/upload` | POST | Upload file (multipart) |
| listUsers | `/workspace/users` | GET | List all users |
| quickSearch | `/workspace/quick-search` | GET | Quick search |
| listProducts | `/workspace/product-list` | GET | List products |
| listManualPositionCategories | `/workspace/manual-position-categories` | GET | List categories |

---

## 🔧 loadOptions Methoden

Die Node bietet 12 dynamische Dropdown-Methoden:

| Methode | API Endpoint | Verwendung |
|---------|-------------|------------|
| `loadProjects` | `/projects` | Project selection |
| `loadTaskStatuses` | `/tasks/statuses` | Task status dropdown |
| `loadTaskTypes` | `/tasks/types` | Task type dropdown |
| `loadEmployees` | `/employees` | Employee selection |
| `loadTeams` | `/teams` | Team selection |
| `loadProjectTaskTypes` | `/projects/{id}` + `/tasks/types` | Project-specific task types |
| `loadTypeStatuses` | `/tasks/types` → statuses | Type-specific statuses |
| `loadProjectCategories` | `/projects/categories` | Project category dropdown |
| `loadProjectStatuses` | `/projects/statuses` | Project status dropdown |
| `loadProjectPhases` | `/projects/phases` | Project phase dropdown |
| `loadActivities` | `/tasks/activities` | Time booking activities |
| `loadProjectUsers` | `/projects/{id}` + `/teams` | Project team members |

### Dependent Dropdowns (Cascading)

**Task Creation Flow:**
```
Project → Type → Status → Assigned To
  ↓        ↓       ↓         ↓
loadProjects → loadProjectTaskTypes → loadTypeStatuses → loadProjectUsers
```

---

## 🎨 Technische Features

### ✅ Implementiert

- [x] **File Upload** - `multipart/form-data` für `/workspace/upload`
- [x] **Grid Pagination** - Konsistentes Pattern: `returnAll`, `limit`, `page`, `pageSize`
- [x] **Quick Search** - Full-text search auf Grid-Endpoints
- [x] **Advanced Filtering** - JSON-basierte Filter (z.B. Organization Type, Project Status)
- [x] **Dependent Dropdowns** - 4-stufige Cascading Selects für Tasks
- [x] **Bulk Operations** - Create/Update Many für Tasks
- [x] **Complex Data Structures** - Variants/Options (JSON), Composite IDs (URL-encoded)
- [x] **Error Handling** - Try/Catch mit TypeScript Type Guards
- [x] **Array Response Handling** - Deduplizierung mit `i === 0` Pattern
- [x] **Conditional Fields** - `displayOptions.show` für kontextabhängige Felder
- [x] **Data Transformation** - Hours → Minutes, Comma-separated → Array, Date Formatting
- [x] **Authentication** - Bearer Token via `httpRequestWithAuthentication`

### 🔍 Design Patterns

**Pagination (Get Many):**
```typescript
const returnAll = this.getNodeParameter('returnAll', 0);
const qs: IDataObject = {};

if (!returnAll) {
  const limit = this.getNodeParameter('limit', 0);
  qs.pageSize = limit;
  qs.page = 1;
}
```

**Array Response (No Duplicates):**
```typescript
if (operation === 'getMany') {
  if (i === 0) {  // Execute only once!
    const response = await api.call(...);
    for (const item of response) {
      returnData.push({ json: item });
    }
  }
}
```

**JSON Filter Construction:**
```typescript
const filters = JSON.stringify([{
  type: 'set',
  fieldName: 'status',
  value: {
    comparison: 'in',
    value: [selectedStatus],
  },
}]);
qs.filters = filters;
```

**File Upload (Multipart):**
```typescript
const binaryData = this.helpers.assertBinaryData(i, 'file');
const formData = {
  file: {
    value: Buffer.from(binaryData.data, 'base64'),
    options: {
      filename: binaryData.fileName,
      contentType: binaryData.mimeType,
    },
  },
};

await api.call(this, 'POST', '/workspace/upload', {}, {}, undefined, { formData });
```

---

## 📚 API Coverage

### Abgedeckte Bereiche (95%)

✅ **Account & Authentication**
✅ **Administration & Settings**
✅ **Attendance & Time Tracking**
✅ **Billing (Invoices, Potential Invoices)**
✅ **Contacts & Employees**
✅ **Insights & Analytics**
✅ **Journal & Notifications**
✅ **Organizations & Members**
✅ **Overtime & Vacations**
✅ **Products & Categories**
✅ **Projects (CRUD + Sub-Resources)**
✅ **Sales (Estimates, Opportunities)**
✅ **Tasks (CRUD + Comments, Subtasks, Stack, Pipeline)**
✅ **Teams**
✅ **Time Bookings & Timetable**
✅ **Workspace Operations**

### Nicht implementiert (5%)

❌ **Webhooks** (API unterstützt Trigger - n8n Trigger Node erforderlich)
❌ **Real-time Updates** (WebSocket - nicht Teil der Public API)
❌ **Batch File Upload** (Single Upload implementiert)

---

## 🚀 Verwendungsbeispiele

### 1. Task Management Workflow

```
1. Get Projects (loadProjects)
2. Create Task with dependent dropdowns
3. Add Comment with time booking
4. Update Status via Comment
5. Get Task Details
```

### 2. Invoice Generation

```
1. Get Potential Invoices
2. Update Potential Invoice (set contact, dates)
3. Create Invoice (via Leadtime UI)
4. Mark Invoice as Sent
5. Get Invoice File URL (PDF)
```

### 3. Time Tracking

```
1. Create Attendance (clock in)
2. Create Time Booking (log hours)
3. Get Timetable (overview)
4. Update Attendance (clock out)
```

### 4. Project Reporting

```
1. Get Project Chart (staff hours)
2. Get Turnover Chart (revenue)
3. Get Workload Chart (open tasks)
```

---

## 📖 Dokumentation

- **OpenAPI Spec:** `leadtime-openapi.json`
- **Credentials:** `credentials/LeadtimeApi.credentials.ts`
- **Node Definition:** `nodes/Leadtime/Leadtime.node.ts`
- **Package Config:** `package.json`

---

## 🔗 Links

- **Leadtime Website:** https://leadtime.de
- **API Docs:** https://leadtime.app/api/public/docs
- **API Base URL:** https://leadtime.app/api/public
- **n8n Docs:** https://docs.n8n.io/integrations/creating-nodes/

---

## ✨ Highlights

**Most Complex Operations:**
- Task Creation (dependent dropdowns, dynamic fields)
- Product Catalog (variants & options as JSON)
- Insight Charts (conditional parameters, enum handling)
- File Upload (multipart/form-data)

**Most Useful Operations:**
- Task: Get Many + Create + Update (Projektmanagement)
- Invoice: Get Many + Mark as Sent + Get File URL (Billing)
- Time Booking: Create + Update (Zeiterfassung)
- Project: Get Many + Get (Projektübersicht)

**Best Practices:**
- ✅ Consistent error handling
- ✅ TypeScript strict mode
- ✅ No duplicate array responses
- ✅ Comprehensive field validation
- ✅ Conditional UI (displayOptions)

---

**Generated:** 2024-12-27  
**Node Version:** 0.1.0  
**Maintained by:** Lukas Ebner

