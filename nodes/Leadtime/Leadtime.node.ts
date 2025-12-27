import type {
	IExecuteFunctions,
	ILoadOptionsFunctions,
	INodeExecutionData,
	INodePropertyOptions,
	INodeType,
	INodeTypeDescription,
	IDataObject,
} from 'n8n-workflow';

export class Leadtime implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Leadtime',
		name: 'leadtime',
		icon: 'file:leadtime.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with Leadtime ERP API',
		defaults: {
			name: 'Leadtime',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'leadtimeApi',
				required: true,
			},
		],
		properties: [
			// ----------------------------------
			//         Resource
			// ----------------------------------
			{
	displayName: 'Resource',
	name: 'resource',
	type: 'options',
	noDataExpression: true,
	options: [
		{
			name: 'Account',
			value: 'account',
		},
		{
			name: 'Attendance',
			value: 'attendance',
		},
		{
			name: 'Contact',
			value: 'contact',
		},
		{
			name: 'Employee',
			value: 'employee',
		},
		{
			name: 'Employee Time Off',
			value: 'employeeTimeOff',
		},
		{
			name: 'Insight',
			value: 'insight',
		},
		{
			name: 'Invoice',
			value: 'invoice',
		},
		{
			name: 'Journal',
			value: 'journal',
		},
		{
			name: 'Notification',
			value: 'notification',
		},
		{
			name: 'Organization',
			value: 'organization',
		},
		{
			name: 'Organization Member',
			value: 'organizationMember',
		},
		{
			name: 'Organization Member Journal',
			value: 'organizationMemberJournal',
		},
		{
			name: 'Overtime',
			value: 'overtime',
		},
		{
			name: 'Potential Invoice',
			value: 'potentialInvoice',
		},
		{
			name: 'Project',
			value: 'project',
		},
		{
			name: 'Project Document',
			value: 'projectDocument',
		},
		{
			name: 'Project Documentation',
			value: 'projectDocumentation',
		},
		{
			name: 'Project Journal',
			value: 'projectJournal',
		},
		{
			name: 'Project Upload',
			value: 'projectUpload',
		},
		{
			name: 'Sales',
			value: 'sales',
		},
		{
			name: 'Administration',
			value: 'administration',
		},
		{
			name: 'Product Catalog',
			value: 'productCatalog',
		},
		{
		name: 'Product Category',
		value: 'productCategory',
	},
	{
		name: 'Project Settings',
		value: 'projectSettings',
	},
	{
		name: 'Role',
		value: 'role',
	},
	{
		name: 'Task',
		value: 'task',
		},
		{
			name: 'Task Comment',
			value: 'taskComment',
		},
		{
			name: 'Task Pipeline',
			value: 'taskPipeline',
		},
		{
			name: 'Task Pipeline Item',
			value: 'taskPipelineItem',
		},
		{
			name: 'Task Product',
			value: 'taskProduct',
		},
		{
		name: 'Task Stack',
		value: 'taskStack',
	},
	{
		name: 'Task Settings',
		value: 'taskSettings',
	},
	{
			name: 'Task Subtask',
			value: 'taskSubtask',
		},
		{
			name: 'Team',
			value: 'team',
		},
		{
			name: 'Time Booking',
			value: 'timeBooking',
		},
		{
			name: 'Timetable',
			value: 'timetable',
		},
		{
		name: 'Vacation',
		value: 'vacation',
	},
	{
		name: 'VAT Rate',
		value: 'vatRate',
	},
	{
			name: 'Workspace',
			value: 'workspace',
		},
	],
	default: 'task',
},

	// ----------------------------------
	//         Administration Operations
	// ----------------------------------
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['administration'],
			},
		},
		options: [
			{
				name: 'Get Basic Settings',
				value: 'getBasicSettings',
				description: 'Get workspace basic settings (localization, attendance, sprints)',
				action: 'Get basic settings',
			},
			{
				name: 'Get Company Settings',
				value: 'getCompanySettings',
				description: 'Get company master data (name, address, tax info)',
				action: 'Get company settings',
			},
			{
				name: 'Get Subscription Status',
				value: 'getSubscriptionStatus',
				description: 'Get workspace subscription and billing information',
				action: 'Get subscription status',
			},
			{
				name: 'List Permissions',
				value: 'listPermissions',
				description: 'Get all available permissions in the system',
				action: 'List available permissions',
			},
			{
				name: 'Update Basic Settings',
				value: 'updateBasicSettings',
				description: 'Update workspace basic settings',
				action: 'Update basic settings',
			},
			{
				name: 'Update Company Settings',
				value: 'updateCompanySettings',
				description: 'Update company master data',
				action: 'Update company settings',
			},
	],
	default: 'getSubscriptionStatus',
},

// ----------------------------------
//         Product Catalog Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['productCatalog'],
		},
	},
	options: [
		{
			name: 'Create',
			value: 'create',
			description: 'Create a new catalog product',
			action: 'Create a product',
		},
		{
			name: 'Delete',
			value: 'delete',
			description: 'Soft delete a catalog product',
			action: 'Delete a product',
		},
		{
			name: 'Get',
			value: 'get',
			description: 'Get product details',
			action: 'Get a product',
		},
		{
			name: 'Get Many',
			value: 'getMany',
			description: 'Get products from the catalog',
			action: 'Get many products',
		},
		{
			name: 'Update',
			value: 'update',
			description: 'Update a catalog product (full update)',
			action: 'Update a product',
		},
	],
	default: 'getMany',
},

// ----------------------------------
//         Product Category Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['productCategory'],
		},
	},
	options: [
		{
			name: 'Delete',
			value: 'delete',
			description: 'Delete a product category',
			action: 'Delete a product category',
		},
		{
			name: 'Get',
			value: 'get',
			description: 'Get product category details',
			action: 'Get a product category',
		},
		{
			name: 'Get Many',
			value: 'getMany',
			description: 'Get all product categories',
			action: 'Get all product categories',
		},
	],
	default: 'getMany',
},

// ----------------------------------
//         Role Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['role'],
		},
	},
	options: [
		{
			name: 'Get',
			value: 'get',
			description: 'Get role details including all permissions',
			action: 'Get a role',
		},
		{
			name: 'Get Many',
			value: 'getMany',
			description: 'Get all roles in the workspace',
			action: 'Get all roles',
		},
	],
	default: 'getMany',
},

// ----------------------------------
//         VAT Rate Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['vatRate'],
		},
	},
	options: [
		{
			name: 'Get Many',
			value: 'getMany',
			description: 'Get all VAT rates configured for the workspace',
			action: 'Get all VAT rates',
		},
	],
	default: 'getMany',
},

// ----------------------------------
//         Task Settings Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['taskSettings'],
		},
	},
	options: [
		{
			name: 'Get Activities',
			value: 'getActivities',
			description: 'Get all work activities for time tracking',
			action: 'Get work activities',
		},
		{
			name: 'Get Custom Fields',
			value: 'getCustomFields',
			description: 'Get all custom fields configured for tasks',
			action: 'Get task custom fields',
		},
		{
			name: 'Get Statuses',
			value: 'getStatuses',
			description: 'Get all task statuses',
			action: 'Get task statuses',
		},
		{
			name: 'Get Types',
			value: 'getTypes',
			description: 'Get all task types',
			action: 'Get task types',
		},
	],
	default: 'getStatuses',
},

// ----------------------------------
//         Project Settings Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['projectSettings'],
		},
	},
	options: [
		{
			name: 'Get Categories',
			value: 'getCategories',
			description: 'Get all project categories',
			action: 'Get project categories',
		},
		{
			name: 'Get Category',
			value: 'getCategory',
			description: 'Get project category details',
			action: 'Get a project category',
		},
		{
			name: 'Get Custom Fields',
			value: 'getCustomFields',
			description: 'Get all custom fields configured for projects',
			action: 'Get project custom fields',
		},
		{
			name: 'Get Phase',
			value: 'getPhase',
			description: 'Get project phase details',
			action: 'Get a project phase',
		},
		{
			name: 'Get Phases',
			value: 'getPhases',
			description: 'Get all project phases',
			action: 'Get project phases',
		},
		{
			name: 'Get Status',
			value: 'getStatus',
			description: 'Get project status details',
			action: 'Get a project status',
		},
		{
			name: 'Get Statuses',
			value: 'getStatuses',
			description: 'Get all project statuses',
			action: 'Get project statuses',
		},
		{
			name: 'Get Support Contingents',
			value: 'getSupportContingents',
			description: 'Get all support contingent templates',
			action: 'Get support contingents',
		},
	],
	default: 'getCategories',
},

// ----------------------------------
//         Administration: Update Basic Settings
// ----------------------------------
{
	displayName: 'Update Fields',
	name: 'updateFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['administration'],
			operation: ['updateBasicSettings'],
		},
	},
	options: [
		{
			displayName: 'Brand Color',
			name: 'brandColor',
			type: 'color',
			default: '#000000',
			description: 'Hex color code for workspace branding',
		},
		{
			displayName: 'Default Language',
			name: 'defaultLanguage',
			type: 'options',
			options: [
				{ name: 'English', value: 'en' },
				{ name: 'German', value: 'de' },
			],
			default: 'en',
		},
		{
			displayName: 'Country',
			name: 'country',
			type: 'string',
			default: '',
			description: 'ISO country code (e.g., US, DE)',
		},
		{
			displayName: 'Timezone',
			name: 'timezone',
			type: 'string',
			default: '',
			description: 'IANA timezone (e.g., Europe/Berlin)',
		},
		{
			displayName: 'Attendance Enabled',
			name: 'attendanceEnabled',
			type: 'boolean',
			default: false,
		},
		{
			displayName: 'Default Time From',
			name: 'defaultTimeFrom',
			type: 'string',
			default: '09:00',
			description: 'Default work start time (HH:MM)',
		},
		{
			displayName: 'Default Time To',
			name: 'defaultTimeTo',
			type: 'string',
			default: '17:00',
			description: 'Default work end time (HH:MM)',
		},
		{
			displayName: 'Sprint Duration (Days)',
			name: 'sprintDuration',
			type: 'number',
			default: 14,
		},
	],
},

// ----------------------------------
//         Administration: Update Company Settings
// ----------------------------------
{
	displayName: 'Update Fields',
	name: 'updateFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['administration'],
			operation: ['updateCompanySettings'],
		},
	},
	options: [
		{
			displayName: 'Company Name',
			name: 'companyName',
			type: 'string',
			default: '',
		},
		{
			displayName: 'Legal Form',
			name: 'legalForm',
			type: 'string',
			default: '',
			description: 'e.g., GmbH, AG, LLC',
		},
		{
			displayName: 'Street',
			name: 'street',
			type: 'string',
			default: '',
		},
		{
			displayName: 'House Number',
			name: 'houseNumber',
			type: 'string',
			default: '',
		},
		{
			displayName: 'Postal Code',
			name: 'postalCode',
			type: 'string',
			default: '',
		},
		{
			displayName: 'City',
			name: 'city',
			type: 'string',
			default: '',
		},
		{
			displayName: 'Country',
			name: 'country',
			type: 'string',
			default: '',
		},
		{
			displayName: 'Phone',
			name: 'phone',
			type: 'string',
			default: '',
		},
		{
			displayName: 'Email',
			name: 'email',
			type: 'string',
			default: '',
		},
		{
			displayName: 'Website',
			name: 'website',
			type: 'string',
			default: '',
		},
		{
			displayName: 'Tax ID',
			name: 'taxId',
			type: 'string',
			default: '',
		},
		{
			displayName: 'IBAN',
			name: 'iban',
			type: 'string',
			default: '',
		},
	],
},

// ----------------------------------
//         Role: Get
// ----------------------------------
{
	displayName: 'Role ID',
	name: 'roleId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['role'],
			operation: ['get'],
		},
	},
	default: '',
	description: 'Role UUID',
},

// ----------------------------------
//         Project Settings: Get Category
// ----------------------------------
{
	displayName: 'Category ID',
	name: 'categoryId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['projectSettings'],
			operation: ['getCategory'],
		},
	},
	default: '',
	description: 'Project Category UUID',
},

// ----------------------------------
//         Project Settings: Get Status
// ----------------------------------
{
	displayName: 'Status ID',
	name: 'statusId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['projectSettings'],
			operation: ['getStatus'],
		},
	},
	default: '',
	description: 'Project Status UUID',
},

// ----------------------------------
//         Project Settings: Get Phase
// ----------------------------------
{
	displayName: 'Phase ID',
	name: 'phaseId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['projectSettings'],
			operation: ['getPhase'],
		},
	},
	default: '',
	description: 'Project Phase UUID',
},

// ----------------------------------
//         Product Catalog: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['getMany'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['getMany'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Additional Options',
	name: 'additionalOptions',
	type: 'collection',
	placeholder: 'Add Option',
	default: {},
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['getMany'],
		},
	},
	options: [
		{
			displayName: 'Page',
			name: 'page',
			type: 'number',
			default: 1,
			description: 'Page number (1-based)',
		},
		{
			displayName: 'Page Size',
			name: 'pageSize',
			type: 'number',
			default: 50,
			description: 'Number of items per page',
		},
		{
			displayName: 'Quick Search',
			name: 'quickSearch',
			type: 'string',
			default: '',
			description: 'Search by product name or number',
		},
		{
			displayName: 'Product Type',
			name: 'productType',
			type: 'options',
			options: [
				{ name: 'All', value: '' },
				{ name: 'Service', value: 'Service' },
				{ name: 'Physical Product', value: 'PhysicalProduct' },
			],
			default: '',
		},
		{
			displayName: 'Category ID',
			name: 'categoryId',
			type: 'string',
			default: '',
			description: 'Filter by category UUID',
		},
	],
},

// ----------------------------------
//         Product Catalog: Get
// ----------------------------------
{
	displayName: 'Product ID',
	name: 'productId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['get'],
		},
	},
	default: '',
	description: 'Product UUID',
},

// ----------------------------------
//         Product Catalog: Delete
// ----------------------------------
{
	displayName: 'Product ID',
	name: 'productId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['delete'],
		},
	},
	default: '',
	description: 'Product UUID to delete',
},

// ----------------------------------
//         Product Category: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['productCategory'],
			operation: ['getMany'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},

// ----------------------------------
//         Product Category: Get
// ----------------------------------
{
	displayName: 'Category ID',
	name: 'categoryId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['productCategory'],
			operation: ['get'],
		},
	},
	default: '',
	description: 'Product Category UUID',
},

// ----------------------------------
//         Product Catalog: Create
// ----------------------------------
{
	displayName: 'Product Name',
	name: 'name',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['create'],
		},
	},
	default: '',
	description: 'Product display name',
},
{
	displayName: 'Product Number',
	name: 'productNumber',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['create'],
		},
	},
	default: '',
	description: 'Unique product number (SKU)',
},
{
	displayName: 'Product Type',
	name: 'type',
	type: 'options',
	required: true,
	options: [
		{ name: 'Service', value: 'Service' },
		{ name: 'Physical Product', value: 'PhysicalProduct' },
	],
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['create'],
		},
	},
	default: 'Service',
},
{
	displayName: 'Unit',
	name: 'unit',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['create'],
		},
	},
	default: 'pcs',
	description: 'Unit of measurement (e.g., pcs, hours, kg)',
},
{
	displayName: 'Additional Fields',
	name: 'additionalFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['create'],
		},
	},
	options: [
		{
			displayName: 'Description',
			name: 'description',
			type: 'string',
			typeOptions: { rows: 3 },
			default: '',
		},
		{
			displayName: 'Category ID',
			name: 'categoryId',
			type: 'string',
			default: '',
			description: 'Product category UUID',
		},
		{
			displayName: 'Net Price',
			name: 'netPrice',
			type: 'number',
			default: 0,
			description: 'Default net price',
		},
		{
			displayName: 'Tax Rate',
			name: 'taxRate',
			type: 'number',
			default: 0,
			description: 'Tax rate (e.g., 19 for 19%)',
		},
		{
			displayName: 'Image ID',
			name: 'imageId',
			type: 'string',
			default: '',
			description: 'Image file UUID from /workspace/upload',
		},
		{
			displayName: 'Has Variants',
			name: 'hasVariants',
			type: 'boolean',
			default: false,
			description: 'Whether this product has variants',
		},
		{
			displayName: 'Variants (JSON)',
			name: 'variants',
			type: 'string',
			typeOptions: { rows: 5 },
			default: '[]',
			description: 'JSON array of variants. Example: [{"optionValues": ["Red", "Large"], "productNumber": "SKU-RED-L", "netPrice": 99.99}]',
		},
		{
			displayName: 'Options (JSON)',
			name: 'options',
			type: 'string',
			typeOptions: { rows: 3 },
			default: '[]',
			description: 'JSON array of variant options. Example: [{"name": "Color", "values": ["Red", "Blue"]}, {"name": "Size", "values": ["S", "M", "L"]}]',
		},
	],
},

// ----------------------------------
//         Product Catalog: Update
// ----------------------------------
{
	displayName: 'Product ID',
	name: 'productId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['update'],
		},
	},
	default: '',
	description: 'Product UUID to update',
},
{
	displayName: 'Product Name',
	name: 'name',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['update'],
		},
	},
	default: '',
	description: 'Product display name',
},
{
	displayName: 'Product Number',
	name: 'productNumber',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['update'],
		},
	},
	default: '',
	description: 'Unique product number (SKU)',
},
{
	displayName: 'Product Type',
	name: 'type',
	type: 'options',
	required: true,
	options: [
		{ name: 'Service', value: 'Service' },
		{ name: 'Physical Product', value: 'PhysicalProduct' },
	],
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['update'],
		},
	},
	default: 'Service',
},
{
	displayName: 'Unit',
	name: 'unit',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['update'],
		},
	},
	default: 'pcs',
	description: 'Unit of measurement (e.g., pcs, hours, kg)',
},
{
	displayName: 'Update Fields',
	name: 'updateFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['productCatalog'],
			operation: ['update'],
		},
	},
	options: [
		{
			displayName: 'Description',
			name: 'description',
			type: 'string',
			typeOptions: { rows: 3 },
			default: '',
		},
		{
			displayName: 'Category ID',
			name: 'categoryId',
			type: 'string',
			default: '',
			description: 'Product category UUID',
		},
		{
			displayName: 'Net Price',
			name: 'netPrice',
			type: 'number',
			default: 0,
			description: 'Default net price',
		},
		{
			displayName: 'Tax Rate',
			name: 'taxRate',
			type: 'number',
			default: 0,
			description: 'Tax rate (e.g., 19 for 19%)',
		},
		{
			displayName: 'Image ID',
			name: 'imageId',
			type: 'string',
			default: '',
			description: 'Image file UUID from /workspace/upload',
		},
		{
			displayName: 'Has Variants',
			name: 'hasVariants',
			type: 'boolean',
			default: false,
			description: 'Whether this product has variants',
		},
		{
			displayName: 'Variants (JSON)',
			name: 'variants',
			type: 'string',
			typeOptions: { rows: 5 },
			default: '[]',
			description: 'JSON array of variants',
		},
		{
			displayName: 'Options (JSON)',
			name: 'options',
			type: 'string',
			typeOptions: { rows: 3 },
			default: '[]',
			description: 'JSON array of variant options',
		},
	],
},

// ----------------------------------
//         Product Category: Delete
// ----------------------------------
{
	displayName: 'Category ID',
	name: 'categoryId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['productCategory'],
			operation: ['delete'],
		},
	},
	default: '',
	description: 'Product Category UUID to delete',
},

// ----------------------------------
//         Account Operations
// ----------------------------------
		{
			displayName: 'Operation',
			name: 'operation',
			type: 'options',
			noDataExpression: true,
			displayOptions: {
				show: {
					resource: ['account'],
				},
			},
		options: [
			{
				name: 'Get Info',
				value: 'getInfo',
				description: 'Get information about the currently authenticated user',
				action: 'Get current user info',
			},
			{
				name: 'Get Employee Data',
				value: 'getEmployeeData',
				description: 'Get detailed employee profile (name, email, phone, address, etc.)',
				action: 'Get employee profile data',
			},
			{
				name: 'Update Employee Data',
				value: 'updateEmployeeData',
				description: 'Update employee profile information',
				action: 'Update employee profile',
			},
		],
	default: 'getInfo',
},

// ----------------------------------
//         Account: Update Employee Data
// ----------------------------------
{
	displayName: 'Update Fields',
	name: 'updateFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['account'],
			operation: ['updateEmployeeData'],
		},
	},
	options: [
		{
			displayName: 'First Name',
			name: 'firstName',
			type: 'string',
			default: '',
			description: 'Employee first name',
		},
		{
			displayName: 'Last Name',
			name: 'lastName',
			type: 'string',
			default: '',
			description: 'Employee last name',
		},
		{
			displayName: 'Email',
			name: 'email',
			type: 'string',
			placeholder: 'name@email.com',
			default: '',
			description: 'Employee email address',
		},
		{
			displayName: 'Phone',
			name: 'phone',
			type: 'string',
			default: '',
			description: 'Phone number',
		},
		{
			displayName: 'Title',
			name: 'title',
			type: 'string',
			default: '',
			description: 'Job title or position',
		},
		{
			displayName: 'Degree',
			name: 'degree',
			type: 'string',
			default: '',
			description: 'Academic degree',
		},
		{
			displayName: 'Birth Date',
			name: 'birthDate',
			type: 'dateTime',
			default: '',
			description: 'Date of birth (ISO8601 format)',
		},
		{
			displayName: 'Street',
			name: 'addressStreet',
			type: 'string',
			default: '',
			description: 'Street name',
		},
		{
			displayName: 'House Number',
			name: 'addressHouseNumber',
			type: 'string',
			default: '',
			description: 'House number',
		},
		{
			displayName: 'ZIP Code',
			name: 'addressZip',
			type: 'string',
			default: '',
			description: 'Postal/ZIP code',
		},
		{
			displayName: 'City',
			name: 'addressCity',
			type: 'string',
			default: '',
			description: 'City name',
		},
		{
			displayName: 'Country',
			name: 'addressCountry',
			type: 'string',
			default: '',
			placeholder: 'DE',
			description: 'ISO 3166-1 alpha-2 country code (e.g., DE, US, AT)',
		},
	],
},

// ----------------------------------
//         Attendance Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['attendance'],
		},
	},
	options: [
		{
			name: 'Create or Update',
			value: 'createOrUpdateAttendance',
			description: 'Create or update attendance record for a date. Updates if record exists.',
			action: 'Create or update attendance',
		},
		{
			name: 'Delete',
			value: 'deleteAttendance',
			description: 'Delete attendance record for a specific date',
			action: 'Delete attendance',
		},
	],
	default: 'createOrUpdateAttendance',
},

// ----------------------------------
//         Attendance: Create or Update
// ----------------------------------
{
	displayName: 'Date',
	name: 'date',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['attendance'],
			operation: ['createOrUpdateAttendance', 'deleteAttendance'],
		},
	},
	default: '',
	placeholder: '2025-01-15',
	description: 'Date in YYYY-MM-DD format',
},
{
	displayName: 'Clock In Time',
	name: 'timeFrom',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['attendance'],
			operation: ['createOrUpdateAttendance'],
		},
	},
	default: '',
	placeholder: '09:00',
	description: 'Start time in 24h format (HH:mm)',
},
{
	displayName: 'Clock Out Time',
	name: 'timeTo',
	type: 'string',
	required: false,
	displayOptions: {
		show: {
			resource: ['attendance'],
			operation: ['createOrUpdateAttendance'],
		},
	},
	default: '',
	placeholder: '17:30',
	description: 'End time in 24h format (HH:mm). Leave empty to clock out later.',
},
{
	displayName: 'Mood',
	name: 'mood',
	type: 'options',
	options: [
		{ name: 'Good 😊', value: 'Good' },
		{ name: 'Neutral 😐', value: 'Neutral' },
		{ name: 'Bad 😞', value: 'Bad' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['attendance'],
			operation: ['createOrUpdateAttendance'],
		},
	},
	default: 'Neutral',
	description: 'Employee mood for the workday',
},
{
	displayName: 'Comment',
	name: 'comment',
	type: 'string',
	typeOptions: {
		rows: 2,
	},
	required: false,
	displayOptions: {
		show: {
			resource: ['attendance'],
			operation: ['createOrUpdateAttendance'],
		},
	},
	default: '',
	description: 'Optional notes about the workday',
},

// ----------------------------------
//         Contact Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['contact'],
		},
	},
	options: [
		{
			name: 'Get Many',
			value: 'getContacts',
			description: 'Get all contacts (employees + organization members) with pagination',
			action: 'Get contacts',
		},
	],
	default: 'getContacts',
},

// ----------------------------------
//         Contact: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['contact'],
			operation: ['getContacts'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['contact'],
			operation: ['getContacts'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['contact'],
			operation: ['getContacts'],
		},
	},
	default: 1,
	description: 'Page number (1-based)',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['contact'],
			operation: ['getContacts'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Quick Search',
	name: 'quickSearch',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['contact'],
			operation: ['getContacts'],
		},
	},
	default: '',
	description: 'Search by name, email, phone, position, organization',
},
{
	displayName: 'Contact Type',
	name: 'contactType',
	type: 'options',
	options: [
		{ name: 'All', value: '' },
		{ name: 'Employee', value: 'EMPLOYEE' },
		{ name: 'Organization Member', value: 'ORGANIZATION_MEMBER' },
	],
	displayOptions: {
		show: {
			resource: ['contact'],
			operation: ['getContacts'],
		},
	},
	default: '',
	description: 'Filter by contact type',
},

// ----------------------------------
//         Employee Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['employee'],
		},
	},
	options: [
		{
			name: 'Create',
			value: 'createEmployee',
			description: 'Create a new employee with optional user account',
			action: 'Create employee',
		},
		{
			name: 'Delete',
			value: 'deleteEmployee',
			description: 'Soft delete employee (anonymizes data, cannot be undone)',
			action: 'Delete employee',
		},
		{
			name: 'Get',
			value: 'getEmployee',
			description: 'Get complete employee details',
			action: 'Get employee',
		},
		{
			name: 'Get Many',
			value: 'getEmployees',
			description: 'Get all employees with pagination',
			action: 'Get employees',
		},
		{
			name: 'Update',
			value: 'updateEmployee',
			description: 'Partially update employee (only provided fields are updated)',
			action: 'Update employee',
		},
	],
	default: 'getEmployees',
},

// ----------------------------------
//         Employee: Get/Update/Delete (need Employee ID)
// ----------------------------------
{
	displayName: 'Employee ID',
	name: 'employeeId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['employee'],
			operation: ['getEmployee', 'updateEmployee', 'deleteEmployee'],
		},
	},
	default: '',
	description: 'Employee ID (UUID)',
},

// ----------------------------------
//         Employee: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['employee'],
			operation: ['getEmployees'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['employee'],
			operation: ['getEmployees'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['employee'],
			operation: ['getEmployees'],
		},
	},
	default: 1,
	description: 'Page number',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['employee'],
			operation: ['getEmployees'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Quick Search',
	name: 'quickSearch',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['employee'],
			operation: ['getEmployees'],
		},
	},
	default: '',
	description: 'Search by name, email, phone, position',
},
{
	displayName: 'Is Active',
	name: 'isActive',
	type: 'options',
	options: [
		{ name: 'All', value: '' },
		{ name: 'Active Only', value: 'true' },
		{ name: 'Inactive Only', value: 'false' },
	],
	displayOptions: {
		show: {
			resource: ['employee'],
			operation: ['getEmployees'],
		},
	},
	default: '',
	description: 'Filter by active status',
},

// ----------------------------------
//         Employee: Create
// ----------------------------------
{
	displayName: 'First Name',
	name: 'firstName',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['employee'],
			operation: ['createEmployee'],
		},
	},
	default: '',
	description: 'Employee first name',
},
{
	displayName: 'Last Name',
	name: 'lastName',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['employee'],
			operation: ['createEmployee'],
		},
	},
	default: '',
	description: 'Employee last name',
},
{
	displayName: 'Email',
	name: 'email',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['employee'],
			operation: ['createEmployee'],
		},
	},
	default: '',
	placeholder: 'name@example.com',
	description: 'Email address (must be unique)',
},
{
	displayName: 'Role ID',
	name: 'roleId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['employee'],
			operation: ['createEmployee'],
		},
	},
	default: '',
	description: 'Role ID for permissions',
},
{
	displayName: 'Additional Fields',
	name: 'additionalFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['employee'],
			operation: ['createEmployee'],
		},
	},
	options: [
		{
			displayName: 'Position',
			name: 'position',
			type: 'string',
			default: '',
			description: 'Job title',
		},
		{
			displayName: 'Can Login',
			name: 'canLogin',
			type: 'boolean',
			default: false,
			description: 'Whether employee can login. If true, creates user account and sends invitation email.',
		},
		{
			displayName: 'Teams',
			name: 'teams',
			type: 'string',
			default: '',
			placeholder: 'team-uuid-1, team-uuid-2',
			description: 'Comma-separated team IDs',
		},
		{
			displayName: 'Avatar ID',
			name: 'avatarId',
			type: 'string',
			default: '',
			description: 'Avatar file ID from /workspace/upload',
		},
	],
},

// ----------------------------------
//         Employee: Update
// ----------------------------------
{
	displayName: 'Update Fields',
	name: 'updateFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['employee'],
			operation: ['updateEmployee'],
		},
	},
	options: [
		{
			displayName: 'First Name',
			name: 'firstName',
			type: 'string',
			default: '',
			description: 'Employee first name',
		},
		{
			displayName: 'Last Name',
			name: 'lastName',
			type: 'string',
			default: '',
			description: 'Employee last name',
		},
		{
			displayName: 'Email',
			name: 'email',
			type: 'string',
			default: '',
			description: 'Email address',
		},
		{
			displayName: 'Title',
			name: 'title',
			type: 'string',
			default: '',
			description: 'Academic title',
		},
		{
			displayName: 'Degree',
			name: 'degree',
			type: 'string',
			default: '',
			description: 'Academic degree',
		},
		{
			displayName: 'Position',
			name: 'position',
			type: 'string',
			default: '',
			description: 'Job title',
		},
		{
			displayName: 'Phone',
			name: 'phone',
			type: 'string',
			default: '',
			description: 'Phone number',
		},
		{
			displayName: 'Street',
			name: 'addressStreet',
			type: 'string',
			default: '',
			description: 'Street name',
		},
		{
			displayName: 'House Number',
			name: 'addressHouseNumber',
			type: 'string',
			default: '',
			description: 'House number',
		},
		{
			displayName: 'ZIP Code',
			name: 'addressZip',
			type: 'string',
			default: '',
			description: 'Postal/ZIP code',
		},
		{
			displayName: 'City',
			name: 'addressCity',
			type: 'string',
			default: '',
			description: 'City name',
		},
		{
			displayName: 'Country',
			name: 'addressCountry',
			type: 'string',
			default: '',
			placeholder: 'DE',
			description: 'ISO 3166-1 alpha-2 country code (e.g., DE, US, AT)',
		},
		{
			displayName: 'Birth Date',
			name: 'birthDate',
			type: 'string',
			default: '',
			placeholder: '1990-01-15',
			description: 'Date of birth (YYYY-MM-DD)',
		},
		{
			displayName: 'Role ID',
			name: 'roleId',
			type: 'string',
			default: '',
			description: 'Role ID for permissions',
		},
		{
			displayName: 'Can Login',
			name: 'canLogin',
			type: 'boolean',
			default: false,
			description: 'Whether employee can login. Changing from false to true creates account.',
		},
		{
			displayName: 'Teams',
			name: 'teams',
			type: 'string',
			default: '',
			placeholder: 'team-uuid-1, team-uuid-2',
			description: 'Comma-separated team IDs',
		},
		{
			displayName: 'Avatar ID',
			name: 'avatarId',
			type: 'string',
			default: '',
			description: 'Avatar file ID',
		},
	],
},

// ----------------------------------
//         Employee Time Off Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['employeeTimeOff'],
		},
	},
	options: [
		{
			name: 'Cancel Vacation',
			value: 'cancelVacation',
			description: 'Cancel a vacation request',
			action: 'Cancel vacation request',
		},
		{
			name: 'Delete Sick Days',
			value: 'deleteSickDays',
			description: 'Permanently delete a sick days record',
			action: 'Delete sick days',
		},
		{
			name: 'Get Future Vacations',
			value: 'getFutureVacations',
			description: 'Get all future vacation requests',
			action: 'Get future vacations',
		},
		{
			name: 'Get Sick Days',
			value: 'getSickDays',
			description: 'Get sick days history',
			action: 'Get sick days',
		},
		{
			name: 'Get Vacation Compensation',
			value: 'getVacationCompensation',
			description: 'Get vacation compensation history',
			action: 'Get vacation compensation',
		},
		{
			name: 'Get Vacation History',
			value: 'getVacationHistory',
			description: 'Get all past vacation requests',
			action: 'Get vacation history',
		},
		{
			name: 'Get Vacation Stats',
			value: 'getVacationStats',
			description: 'Get vacation statistics (entitlement, used, remaining)',
			action: 'Get vacation statistics',
		},
		{
			name: 'Request Sick Days',
			value: 'requestSickDays',
			description: 'Report sick days',
			action: 'Request sick days',
		},
		{
			name: 'Request Vacation',
			value: 'requestVacation',
			description: 'Submit a new vacation request',
			action: 'Request vacation',
		},
		{
			name: 'Update Sick Days',
			value: 'updateSickDays',
			description: 'Update a sick days record',
			action: 'Update sick days',
		},
		{
			name: 'Update Vacation',
			value: 'updateVacation',
			description: 'Update a pending vacation request',
			action: 'Update vacation',
		},
	],
	default: 'getFutureVacations',
},

// ----------------------------------
//         Employee Time Off: Get Vacation Stats
// ----------------------------------
{
	displayName: 'Year',
	name: 'year',
	type: 'number',
	required: false,
	displayOptions: {
		show: {
			resource: ['employeeTimeOff'],
			operation: ['getVacationStats'],
		},
	},
	default: new Date().getFullYear(),
	description: 'Year to get statistics for (defaults to current year)',
},

// ----------------------------------
//         Employee Time Off: Update/Cancel Vacation
// ----------------------------------
{
	displayName: 'Vacation ID',
	name: 'vacationId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['employeeTimeOff'],
			operation: ['updateVacation', 'cancelVacation'],
		},
	},
	default: '',
	description: 'ID of the vacation request',
},

// ----------------------------------
//         Employee Time Off: Update/Delete Sick Days
// ----------------------------------
{
	displayName: 'Sick Days ID',
	name: 'sickDaysId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['employeeTimeOff'],
			operation: ['updateSickDays', 'deleteSickDays'],
		},
	},
	default: '',
	description: 'ID of the sick days record',
},

// ----------------------------------
//         Employee Time Off: Request/Update Vacation & Sick Days
// ----------------------------------
{
	displayName: 'Start Date',
	name: 'dateFrom',
	type: 'dateTime',
	required: true,
	displayOptions: {
		show: {
			resource: ['employeeTimeOff'],
			operation: ['requestVacation', 'updateVacation', 'requestSickDays', 'updateSickDays'],
		},
	},
	default: '',
	description: 'First day of vacation or sick leave',
},
{
	displayName: 'End Date',
	name: 'dateTo',
	type: 'dateTime',
	required: true,
	displayOptions: {
		show: {
			resource: ['employeeTimeOff'],
			operation: ['requestVacation', 'updateVacation', 'requestSickDays', 'updateSickDays'],
		},
	},
	default: '',
	description: 'Last day of vacation or sick leave',
},

// ----------------------------------
//         Employee Time Off: Sick Days Comment & Files
// ----------------------------------
{
	displayName: 'Comment',
	name: 'comment',
	type: 'string',
	required: false,
	displayOptions: {
		show: {
			resource: ['employeeTimeOff'],
			operation: ['requestSickDays', 'updateSickDays'],
		},
	},
	default: '',
	description: 'Optional comment (e.g., symptoms)',
},
{
	displayName: 'Attached Files IDs',
	name: 'attachedFilesIds',
	type: 'string',
	required: false,
	displayOptions: {
		show: {
			resource: ['employeeTimeOff'],
			operation: ['updateSickDays'],
		},
	},
	default: '',
	placeholder: 'uuid1, uuid2, uuid3',
	description: 'Comma-separated file IDs to attach to the sick days record',
},

// ----------------------------------
//         Invoice Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['invoice'],
		},
	},
	options: [
		{
			name: 'Delete',
			value: 'deleteInvoice',
			description: 'Delete a new invoice (status "New" only). Returns items to potential invoices.',
			action: 'Delete invoice',
		},
		{
			name: 'Get',
			value: 'getInvoice',
			description: 'Get complete invoice details including all billable items',
			action: 'Get invoice',
		},
		{
			name: 'Get Canceled',
			value: 'getCanceledInvoices',
			description: 'Get invoices that have been cancelled',
			action: 'Get canceled invoices',
		},
		{
			name: 'Get Contacts',
			value: 'getInvoiceContacts',
			description: 'Get available invoice recipients for a project',
			action: 'Get invoice contacts',
		},
		{
			name: 'Get File URL',
			value: 'getInvoiceFileUrl',
			description: 'Get URL to download invoice PDF or XML',
			action: 'Get invoice file URL',
		},
		{
			name: 'Get New',
			value: 'getNewInvoices',
			description: 'Get invoices that are created but not yet sent or overdue',
			action: 'Get new invoices',
		},
		{
			name: 'Get Overdue',
			value: 'getOverdueInvoices',
			description: 'Get invoices past their payment due date',
			action: 'Get overdue invoices',
		},
		{
			name: 'Get Paid',
			value: 'getPaidInvoices',
			description: 'Get invoices that have been marked as paid',
			action: 'Get paid invoices',
		},
		{
			name: 'Get Settings',
			value: 'getInvoiceSettings',
			description: 'Get invoice settings (language, fees, interest, custom texts)',
			action: 'Get invoice settings',
		},
		{
			name: 'Mark as Paid',
			value: 'markAsPaid',
			description: 'Mark invoice as paid. Records payment date.',
			action: 'Mark invoice as paid',
		},
		{
			name: 'Mark as Sent',
			value: 'markAsSent',
			description: 'Mark invoice as sent. Starts payment term tracking.',
			action: 'Mark invoice as sent',
		},
		{
			name: 'Mark as Unpaid',
			value: 'markAsUnpaid',
			description: 'Revert a paid invoice back to unpaid status',
			action: 'Mark invoice as unpaid',
		},
		{
			name: 'Mark First Reminder Sent',
			value: 'markFirstReminderAsSent',
			description: 'Mark first payment reminder as sent (for overdue invoices)',
			action: 'Mark first reminder as sent',
		},
		{
			name: 'Mark Second Reminder Sent',
			value: 'markSecondReminderAsSent',
			description: 'Mark second payment reminder as sent (for overdue invoices)',
			action: 'Mark second reminder as sent',
		},
		{
			name: 'Send',
			value: 'sendInvoice',
			description: 'Send invoice via email as PDF. Contact must have valid email.',
			action: 'Send invoice',
		},
		{
			name: 'Set Contact',
			value: 'setInvoiceContact',
			description: 'Set or update the invoice recipient',
			action: 'Set invoice contact',
		},
		{
			name: 'Update Settings',
			value: 'updateInvoiceSettings',
			description: 'Update invoice settings (partial update)',
			action: 'Update invoice settings',
		},
	],
	default: 'getNewInvoices',
},

// ----------------------------------
//         Invoice: Get/Delete/Mark Operations (need Invoice ID)
// ----------------------------------
{
	displayName: 'Invoice ID',
	name: 'invoiceId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: [
				'getInvoice',
				'deleteInvoice',
				'markAsPaid',
				'markAsUnpaid',
				'markAsSent',
				'markFirstReminderAsSent',
				'markSecondReminderAsSent',
				'sendInvoice',
				'setInvoiceContact',
				'getInvoiceSettings',
				'updateInvoiceSettings',
				'getInvoiceFileUrl',
			],
		},
	},
	default: '',
	description: 'Invoice ID (UUID)',
},

// ----------------------------------
//         Invoice: Get Contacts
// ----------------------------------
{
	displayName: 'Project',
	name: 'projectId',
	type: 'options',
	typeOptions: {
		loadOptionsMethod: 'loadProjects',
	},
	required: true,
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['getInvoiceContacts'],
		},
	},
	default: '',
	description: 'Project to get invoice contacts for',
},

// ----------------------------------
//         Invoice: Set Contact
// ----------------------------------
{
	displayName: 'Contact ID',
	name: 'contactId',
	type: 'string',
	required: false,
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['setInvoiceContact'],
		},
	},
	default: '',
	description: 'Contact ID from "Get Contacts". Leave empty to clear.',
},

// ----------------------------------
//         Invoice: Get File URL
// ----------------------------------
{
	displayName: 'File Type',
	name: 'fileType',
	type: 'options',
	options: [
		{ name: 'PDF (with ZUGFeRD/XRechnung)', value: 'pdf' },
		{ name: 'PDF (without XML)', value: 'pdf-without-invoice' },
		{ name: 'XML E-Invoice (XRechnung)', value: 'xml-einvoice' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['getInvoiceFileUrl'],
		},
	},
	default: 'pdf',
	description: 'File format to download',
},
{
	displayName: 'Document Type',
	name: 'documentType',
	type: 'options',
	options: [
		{ name: 'Invoice', value: 'invoice' },
		{ name: 'Cancellation', value: 'cancel' },
		{ name: 'First Reminder', value: 'first-reminder' },
		{ name: 'Second Reminder', value: 'second-reminder' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['getInvoiceFileUrl'],
		},
	},
	default: 'invoice',
	description: 'Type of document to download',
},

// ----------------------------------
//         Invoice: Update Settings
// ----------------------------------
{
	displayName: 'Invoice Due Days',
	name: 'invoiceDueDays',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['updateInvoiceSettings'],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 120,
	},
	default: 14,
	description: 'Days until invoice is due (1-120)',
},
{
	displayName: 'Enable Reminder Fee',
	name: 'enableInvoiceReminderFee',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['updateInvoiceSettings'],
		},
	},
	default: false,
	description: 'Whether to enable reminder fees',
},
{
	displayName: 'Reminder Fee',
	name: 'invoiceReminderFee',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['updateInvoiceSettings'],
		},
	},
	typeOptions: {
		minValue: 0,
		maxValue: 1000,
	},
	default: 5,
	description: 'Reminder fee amount (0-1000)',
},
{
	displayName: 'Enable Interest',
	name: 'enableInvoiceInterest',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['updateInvoiceSettings'],
		},
	},
	default: false,
	description: 'Whether to enable interest on overdue invoices',
},
{
	displayName: 'Base Interest Rate',
	name: 'baseInvoiceInterest',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['updateInvoiceSettings'],
		},
	},
	typeOptions: {
		minValue: 0,
		maxValue: 1000,
	},
	default: 3.62,
	description: 'Base interest rate % (0-1000)',
},
{
	displayName: 'Invoice Interest Rate',
	name: 'invoiceInterest',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['updateInvoiceSettings'],
		},
	},
	typeOptions: {
		minValue: 0,
		maxValue: 1000,
	},
	default: 9,
	description: 'Total interest rate % (0-1000)',
},
{
	displayName: 'Invoice Language',
	name: 'invoiceLanguage',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['updateInvoiceSettings'],
		},
	},
	default: 'de',
	placeholder: 'de',
	description: 'Language code for invoice (e.g., "de", "en")',
},

// ----------------------------------
//         Invoice: Get Many Operations (Pagination)
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['getNewInvoices', 'getPaidInvoices', 'getCanceledInvoices', 'getOverdueInvoices'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['getNewInvoices', 'getPaidInvoices', 'getCanceledInvoices', 'getOverdueInvoices'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['getNewInvoices', 'getPaidInvoices', 'getCanceledInvoices', 'getOverdueInvoices'],
		},
	},
	default: 1,
	description: 'Page number (1-based)',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['getNewInvoices', 'getPaidInvoices', 'getCanceledInvoices', 'getOverdueInvoices'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Quick Search',
	name: 'quickSearch',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['invoice'],
			operation: ['getNewInvoices', 'getPaidInvoices', 'getCanceledInvoices', 'getOverdueInvoices'],
		},
	},
	default: '',
	description: 'Search by invoice number',
},

// ----------------------------------
//         Insight Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['insight'],
		},
	},
	options: [
		{
			name: 'Goal Chart',
			value: 'getGoalChart',
			description: 'Analyze employee goal progress (attendance, booked hours, billable hours)',
			action: 'Get goal chart',
		},
		{
			name: 'Project Chart',
			value: 'getProjectChart',
			description: 'Analyze working hours spent on projects over time',
			action: 'Get project chart',
		},
		{
			name: 'Staff Chart',
			value: 'getStaffChart',
			description: 'Analyze employee time tracking across projects and task types',
			action: 'Get staff chart',
		},
		{
			name: 'Turnover Chart',
			value: 'getTurnoverChart',
			description: 'Analyze revenue across projects and revenue types',
			action: 'Get turnover chart',
		},
		{
			name: 'Workload Chart',
			value: 'getWorkloadChart',
			description: 'Analyze open task volumes across projects',
			action: 'Get workload chart',
		},
	],
	default: 'getProjectChart',
},

// ----------------------------------
//         Insight: Project Chart
// ----------------------------------
{
	displayName: 'Project IDs',
	name: 'projectIds',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getProjectChart', 'getTurnoverChart', 'getWorkloadChart'],
		},
	},
	default: '',
	placeholder: 'uuid1, uuid2, uuid3',
	description: 'Comma-separated Project IDs (UUIDs)',
},
{
	displayName: 'Model',
	name: 'model',
	type: 'options',
	options: [
		{ name: 'Time Series', value: 'timeSeries' },
		{ name: 'Total', value: 'total' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getProjectChart'],
		},
	},
	default: 'timeSeries',
	description: 'Trends over time or aggregated totals',
},
{
	displayName: 'Period',
	name: 'period',
	type: 'options',
	options: [
		{ name: 'Months', value: 'months' },
		{ name: 'Weeks', value: 'weeks' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getProjectChart'],
		},
	},
	default: 'months',
	description: 'Time period grouping',
},
{
	displayName: 'Start Date',
	name: 'startDate',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getProjectChart', 'getStaffChart', 'getTurnoverChart'],
		},
	},
	default: '',
	placeholder: '2025-01-01',
	description: 'Start date YYYY-MM-DD (auto-calculated if empty)',
},
{
	displayName: 'End Date',
	name: 'endDate',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getProjectChart', 'getStaffChart', 'getTurnoverChart'],
		},
	},
	default: '',
	placeholder: '2025-12-31',
	description: 'End date YYYY-MM-DD (auto-calculated if empty)',
},
{
	displayName: 'Breakdown',
	name: 'breakdown',
	type: 'options',
	options: [
		{ name: 'None', value: 'none' },
		{ name: 'By User', value: 'byUser' },
		{ name: 'By Task Type', value: 'byTaskType' },
		{ name: 'By Task', value: 'byTask' },
		{ name: 'By Project', value: 'byProject' },
	],
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getProjectChart'],
		},
	},
	default: 'none',
	description: 'How to break down the data',
},
{
	displayName: 'View Style',
	name: 'viewStyle',
	type: 'options',
	options: [
		{ name: 'Trend (cumulative)', value: 'trend' },
		{ name: 'Period Comparison (per-period)', value: 'periodComparison' },
	],
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getProjectChart'],
			model: ['timeSeries'],
		},
	},
	default: 'trend',
	description: 'Cumulative or per-period view (only for single project + timeSeries)',
},
{
	displayName: 'Display Style',
	name: 'displayStyle',
	type: 'options',
	options: [
		{ name: 'Groups (separate lines)', value: 'groups' },
		{ name: 'Stacks (stacked bars)', value: 'stacks' },
	],
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getProjectChart'],
			model: ['timeSeries'],
		},
	},
	default: 'groups',
	description: 'Separate lines or stacked bars (only for multiple projects + timeSeries)',
},

// ----------------------------------
//         Insight: Staff Chart
// ----------------------------------
{
	displayName: 'Staff IDs',
	name: 'staffIds',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getStaffChart', 'getGoalChart'],
		},
	},
	default: '',
	placeholder: 'uuid1, uuid2, uuid3',
	description: 'Comma-separated Employee IDs (UUIDs)',
},
{
	displayName: 'Model',
	name: 'model',
	type: 'options',
	options: [
		{ name: 'Comparison', value: 'comparison' },
		{ name: 'Total', value: 'total' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getStaffChart', 'getTurnoverChart'],
		},
	},
	default: 'comparison',
	description: 'Time-series comparison or aggregated totals',
},
{
	displayName: 'Period',
	name: 'period',
	type: 'options',
	options: [
		{ name: 'Months', value: 'months' },
		{ name: 'Weeks', value: 'weeks' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getStaffChart'],
		},
	},
	default: 'months',
	description: 'Time period grouping',
},
{
	displayName: 'Breakdown',
	name: 'breakdown',
	type: 'options',
	options: [
		{ name: 'By Project', value: 'byProject' },
		{ name: 'By Task Type', value: 'byTaskType' },
		{ name: 'By Chargeable Time', value: 'byChargeableTime' },
		{ name: 'By Value Groups', value: 'byValueGroups' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getStaffChart'],
		},
	},
	default: 'byProject',
	description: 'How to break down employee time',
},

// ----------------------------------
//         Insight: Turnover Chart
// ----------------------------------
{
	displayName: 'Breakdown',
	name: 'breakdown',
	type: 'options',
	options: [
		{ name: 'By Project', value: 'byProject' },
		{ name: 'By Revenue Type', value: 'byRevenueType' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getTurnoverChart'],
		},
	},
	default: 'byProject',
	description: 'How to break down revenue. Note: comparison model only supports byRevenueType',
},
{
	displayName: 'Include Trend',
	name: 'includeTrend',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getTurnoverChart'],
			model: ['total'],
		},
	},
	default: false,
	description: 'Whether to enable 6-month revenue forecast (only for total model)',
},

// ----------------------------------
//         Insight: Goal Chart
// ----------------------------------
{
	displayName: 'Time Frame',
	name: 'timeFrame',
	type: 'options',
	options: [
		{ name: 'Today', value: 'today' },
		{ name: 'Week', value: 'week' },
		{ name: 'Month', value: 'month' },
		{ name: 'Quarter', value: 'quarter' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getGoalChart'],
		},
	},
	default: 'month',
	description: 'Time frame for goal analysis',
},
{
	displayName: 'Group Users',
	name: 'groupUsers',
	type: 'options',
	options: [
		{ name: 'Individual', value: 'individual' },
		{ name: 'Total', value: 'total' },
	],
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getGoalChart'],
		},
	},
	default: 'individual',
	description: 'One row per employee or aggregated total',
},

// ----------------------------------
//         Insight: Workload Chart
// ----------------------------------
{
	displayName: 'Model',
	name: 'model',
	type: 'options',
	options: [
		{ name: 'Today', value: 'TODAY' },
		{ name: 'Over Time', value: 'OVER_TIME' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getWorkloadChart'],
		},
	},
	default: 'TODAY',
	description: 'Current snapshot or historical trend',
},
{
	displayName: 'Start Date',
	name: 'startDate',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getWorkloadChart'],
			model: ['OVER_TIME'],
		},
	},
	default: '',
	placeholder: '2025-01-01',
	description: 'Start date YYYY-MM-DD (required for OVER_TIME)',
},
{
	displayName: 'End Date',
	name: 'endDate',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getWorkloadChart'],
			model: ['OVER_TIME'],
		},
	},
	default: '',
	placeholder: '2025-12-31',
	description: 'End date YYYY-MM-DD (required for OVER_TIME)',
},
{
	displayName: 'Periods',
	name: 'periods',
	type: 'options',
	options: [
		{ name: 'Months', value: 'MONTHS' },
		{ name: 'Weeks', value: 'WEEKS' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getWorkloadChart'],
			model: ['OVER_TIME'],
		},
	},
	default: 'MONTHS',
	description: 'Time period grouping (required for OVER_TIME)',
},
{
	displayName: 'Breakdown By',
	name: 'breakdownBy',
	type: 'options',
	options: [
		{ name: 'Project', value: 'PROJECT' },
		{ name: 'Task Type', value: 'TASK_TYPE' },
		{ name: 'Status', value: 'STATUS' },
		{ name: 'Age', value: 'AGE' },
	],
	displayOptions: {
		show: {
			resource: ['insight'],
			operation: ['getWorkloadChart'],
		},
	},
	default: 'PROJECT',
	description: 'How to break down open tasks',
},

// ----------------------------------
//         Journal Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['journal'],
		},
	},
	options: [
		{
			name: 'Create',
			value: 'createJournal',
			description: 'Create a new journal entry',
			action: 'Create journal entry',
		},
		{
			name: 'Delete',
			value: 'deleteJournal',
			description: 'Delete a journal entry',
			action: 'Delete journal entry',
		},
		{
			name: 'Get Many',
			value: 'getJournal',
			description: 'Get journal entries with pagination',
			action: 'Get journal entries',
		},
		{
			name: 'Patch',
			value: 'patchJournal',
			description: 'Partially update a journal entry',
			action: 'Patch journal entry',
		},
		{
			name: 'Update',
			value: 'updateJournal',
			description: 'Update a journal entry (replaces all fields)',
			action: 'Update journal entry',
		},
	],
	default: 'getJournal',
},

// ----------------------------------
//         Journal: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['journal'],
			operation: ['getJournal'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['journal'],
			operation: ['getJournal'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['journal'],
			operation: ['getJournal'],
		},
	},
	default: 1,
	description: 'Page number',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['journal'],
			operation: ['getJournal'],
		},
	},
	default: 50,
	description: 'Items per page',
},

// ----------------------------------
//         Journal: Create/Update/Patch
// ----------------------------------
{
	displayName: 'Journal ID',
	name: 'journalId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['journal'],
			operation: ['updateJournal', 'patchJournal', 'deleteJournal'],
		},
	},
	default: '',
	description: 'ID of the journal entry',
},
{
	displayName: 'Content',
	name: 'body',
	type: 'string',
	typeOptions: {
		rows: 4,
	},
	required: true,
	displayOptions: {
		show: {
			resource: ['journal'],
			operation: ['createJournal', 'updateJournal'],
		},
	},
	default: '',
	description: 'Journal entry content (HTML/Markdown supported)',
},
{
	displayName: 'Content',
	name: 'body',
	type: 'string',
	typeOptions: {
		rows: 4,
	},
	required: false,
	displayOptions: {
		show: {
			resource: ['journal'],
			operation: ['patchJournal'],
		},
	},
	default: '',
	description: 'Journal entry content (HTML/Markdown supported)',
},
{
	displayName: 'Mood',
	name: 'mood',
	type: 'options',
	options: [
		{ name: 'Happy', value: 'Happy' },
		{ name: 'Neutral', value: 'Neutral' },
		{ name: 'Sad', value: 'Sad' },
	],
	displayOptions: {
		show: {
			resource: ['journal'],
			operation: ['createJournal', 'updateJournal', 'patchJournal'],
		},
	},
	default: 'Neutral',
	description: 'Mood for this journal entry',
},
{
	displayName: 'Reminder',
	name: 'reminder',
	type: 'dateTime',
	displayOptions: {
		show: {
			resource: ['journal'],
			operation: ['createJournal', 'updateJournal', 'patchJournal'],
		},
	},
	default: '',
	description: 'Reminder date for this journal entry',
},

// ----------------------------------
//         Notification Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['notification'],
		},
	},
	options: [
		{
			name: 'Get Many',
			value: 'getNotifications',
			description: 'Get user notifications',
			action: 'Get notifications',
		},
	],
	default: 'getNotifications',
},

// ----------------------------------
//         Notification: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['notification'],
			operation: ['getNotifications'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['notification'],
			operation: ['getNotifications'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['notification'],
			operation: ['getNotifications'],
		},
	},
	default: 1,
	description: 'Page number',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['notification'],
			operation: ['getNotifications'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Unread Only',
	name: 'unreadOnly',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['notification'],
			operation: ['getNotifications'],
		},
	},
	default: false,
	description: 'Whether to return only unread notifications',
},

// ----------------------------------
//         Organization Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['organization'],
		},
	},
	options: [
		{
			name: 'Create',
			value: 'createOrganization',
			description: 'Create a new organization (customer, partner, etc.)',
			action: 'Create organization',
		},
		{
			name: 'Delete',
			value: 'deleteOrganization',
			description: 'Soft delete organization and all associated projects',
			action: 'Delete organization',
		},
		{
			name: 'Get',
			value: 'getOrganization',
			description: 'Get complete organization details',
			action: 'Get organization',
		},
		{
			name: 'Get Many',
			value: 'getOrganizations',
			description: 'Get all organizations (customers, prospects, partners, etc.)',
			action: 'Get organizations',
		},
		{
			name: 'Update',
			value: 'updateOrganization',
			description: 'Full update - all fields required (use PATCH for partial)',
			action: 'Update organization',
		},
		{
			name: 'Update (Partial)',
			value: 'patchOrganization',
			description: 'Partial update - only provided fields are changed',
			action: 'Update organization partially',
		},
	],
	default: 'getOrganizations',
},

// ----------------------------------
//         Organization: Get/Update/Delete (need Organization ID)
// ----------------------------------
{
	displayName: 'Organization ID',
	name: 'organizationId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['getOrganization', 'updateOrganization', 'patchOrganization', 'deleteOrganization'],
		},
	},
	default: '',
	description: 'Organization ID (UUID)',
},

// ----------------------------------
//         Organization: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['getOrganizations'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['getOrganizations'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['getOrganizations'],
		},
	},
	default: 1,
	description: 'Page number (1-based)',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['getOrganizations'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Quick Search',
	name: 'quickSearch',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['getOrganizations'],
		},
	},
	default: '',
	description: 'Search by name, shortName',
},
{
	displayName: 'Organization Type',
	name: 'organizationType',
	type: 'options',
	options: [
		{ name: 'All', value: '' },
		{ name: 'Customer', value: 'Customer' },
		{ name: 'Prospect', value: 'Prospect' },
		{ name: 'Target', value: 'Target' },
		{ name: 'Partner', value: 'Partner' },
		{ name: 'Supplier', value: 'Supplier' },
		{ name: 'Service Provider', value: 'ServiceProvider' },
		{ name: 'Investor', value: 'Investor' },
		{ name: 'Competitor', value: 'Competitor' },
		{ name: 'Government Agency', value: 'GovernmentAgency' },
		{ name: 'Educational Institution', value: 'EducationalInstitution' },
	],
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['getOrganizations'],
		},
	},
	default: '',
	description: 'Filter by organization type',
},

// ----------------------------------
//         Organization: Create/Update Required Fields
// ----------------------------------
{
	displayName: 'Name',
	name: 'name',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['createOrganization', 'updateOrganization'],
		},
	},
	default: '',
	description: 'Full legal name of the organization',
},
{
	displayName: 'Type',
	name: 'type',
	type: 'options',
	options: [
		{ name: 'Customer', value: 'Customer' },
		{ name: 'Prospect', value: 'Prospect' },
		{ name: 'Target', value: 'Target' },
		{ name: 'Partner', value: 'Partner' },
		{ name: 'Supplier', value: 'Supplier' },
		{ name: 'Service Provider', value: 'ServiceProvider' },
		{ name: 'Investor', value: 'Investor' },
		{ name: 'Competitor', value: 'Competitor' },
		{ name: 'Government Agency', value: 'GovernmentAgency' },
		{ name: 'Educational Institution', value: 'EducationalInstitution' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['createOrganization', 'updateOrganization'],
		},
	},
	default: 'Customer',
	description: 'Type of organization',
},
{
	displayName: 'Color',
	name: 'color',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['createOrganization', 'updateOrganization'],
		},
	},
	default: '#FF5733',
	placeholder: '#FF5733',
	description: 'Hex color code for organization branding',
},

// ----------------------------------
//         Organization: Create/Update Optional Fields
// ----------------------------------
{
	displayName: 'Additional Fields',
	name: 'additionalFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['createOrganization', 'updateOrganization'],
		},
	},
	options: [
		{
			displayName: 'Short Name',
			name: 'shortName',
			type: 'string',
			default: '',
			description: '3-5 character abbreviation (auto-generated if empty)',
		},
		{
			displayName: 'Icon',
			name: 'icon',
			type: 'string',
			default: '',
			placeholder: ':building:',
			description: 'Icon identifier',
		},
		{
			displayName: 'Legal Form',
			name: 'legalForm',
			type: 'string',
			default: '',
			placeholder: 'GmbH',
			description: 'Legal form (GmbH, AG, LLC, etc.)',
		},
		{
			displayName: 'Short Description',
			name: 'shortDescription',
			type: 'string',
			default: '',
			description: 'Brief description of the organization',
		},
		{
			displayName: 'Start of Collaboration',
			name: 'startOfCollaboration',
			type: 'string',
			default: '',
			placeholder: '2025-01-15',
			description: 'Date YYYY-MM-DD when collaboration started',
		},
		{
			displayName: 'Logo ID',
			name: 'logoId',
			type: 'string',
			default: '',
			description: 'Logo file ID from /workspace/upload',
		},
	],
},
{
	displayName: 'Contact Fields',
	name: 'contactFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['createOrganization', 'updateOrganization'],
		},
	},
	options: [
		{
			displayName: 'Street',
			name: 'addressStreet',
			type: 'string',
			default: '',
			description: 'Street name',
		},
		{
			displayName: 'House Number',
			name: 'addressHouseNumber',
			type: 'string',
			default: '',
			description: 'House number',
		},
		{
			displayName: 'ZIP Code',
			name: 'addressZip',
			type: 'string',
			default: '',
			description: 'Postal/ZIP code',
		},
		{
			displayName: 'City',
			name: 'addressCity',
			type: 'string',
			default: '',
			description: 'City name',
		},
		{
			displayName: 'Country',
			name: 'addressCountry',
			type: 'string',
			default: '',
			placeholder: 'DE',
			description: 'ISO 3166-1 alpha-2 country code',
		},
		{
			displayName: 'Phone Number',
			name: 'phoneNumber',
			type: 'string',
			default: '',
			description: 'Phone number',
		},
		{
			displayName: 'Fax Number',
			name: 'faxNumber',
			type: 'string',
			default: '',
			description: 'Fax number',
		},
		{
			displayName: 'Email',
			name: 'email',
			type: 'string',
			default: '',
			description: 'Email address',
		},
		{
			displayName: 'Website',
			name: 'website',
			type: 'string',
			default: '',
			placeholder: 'https://example.com',
			description: 'Website URL',
		},
	],
},
{
	displayName: 'Legal Fields',
	name: 'legalFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['createOrganization', 'updateOrganization'],
		},
	},
	options: [
		{
			displayName: 'Tax Number',
			name: 'taxNumber',
			type: 'string',
			default: '',
			description: 'Tax identification number',
		},
		{
			displayName: 'Registration Number',
			name: 'registrationNumber',
			type: 'string',
			default: '',
			description: 'Company registration number',
		},
		{
			displayName: 'Registration Court',
			name: 'registrationCourt',
			type: 'string',
			default: '',
			description: 'Court where company is registered',
		},
	],
},
{
	displayName: 'Invoice Settings',
	name: 'invoiceSettings',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['createOrganization', 'updateOrganization'],
		},
	},
	options: [
		{
			displayName: 'Hour Rate',
			name: 'hourRate',
			type: 'number',
			default: 0,
			description: 'Hourly rate for billing',
		},
		{
			displayName: 'Invoice Due Days',
			name: 'invoiceDueDays',
			type: 'number',
			typeOptions: {
				minValue: 1,
				maxValue: 120,
			},
			default: 14,
			description: 'Days until invoice is due (1-120)',
		},
		{
			displayName: 'Enable Reminder Fee',
			name: 'enableInvoiceReminderFee',
			type: 'boolean',
			default: false,
			description: 'Whether to enable reminder fees',
		},
		{
			displayName: 'Reminder Fee',
			name: 'invoiceReminderFee',
			type: 'number',
			default: 5,
			description: 'Reminder fee amount',
		},
		{
			displayName: 'Enable Interest',
			name: 'enableInvoiceInterest',
			type: 'boolean',
			default: false,
			description: 'Whether to enable interest on overdue invoices',
		},
		{
			displayName: 'Base Interest Rate',
			name: 'baseInvoiceInterest',
			type: 'number',
			default: 3.62,
			description: 'Base interest rate %',
		},
		{
			displayName: 'Invoice Interest Rate',
			name: 'invoiceInterest',
			type: 'number',
			default: 9,
			description: 'Total interest rate %',
		},
		{
			displayName: 'Invoice Language',
			name: 'invoiceLanguage',
			type: 'string',
			default: 'de',
			placeholder: 'de',
			description: 'Language code for invoices (de, en, etc.)',
		},
	],
},
{
	displayName: 'Document Settings',
	name: 'documentSettings',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['createOrganization', 'updateOrganization'],
		},
	},
	options: [
		{
			displayName: 'Enable Table of Contents',
			name: 'projectDocumentEnableToc',
			type: 'boolean',
			default: false,
			description: 'Whether to enable table of contents in project documents',
		},
		{
			displayName: 'Title Page',
			name: 'projectDocumentTitlePage',
			type: 'boolean',
			default: false,
			description: 'Whether to include title page in project documents',
		},
		{
			displayName: 'Heading Style',
			name: 'projectDocumentHeadingStyle',
			type: 'string',
			default: '',
			description: 'Heading style for project documents',
		},
		{
			displayName: 'Default Contact User ID',
			name: 'projectDocumentDefaultContactUserId',
			type: 'string',
			default: '',
			description: 'Default contact UUID for project documents',
		},
	],
},

// ----------------------------------
//         Organization: Patch (all optional)
// ----------------------------------
{
	displayName: 'Update Fields',
	name: 'updateFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['organization'],
			operation: ['patchOrganization'],
		},
	},
	options: [
		{
			displayName: 'Name',
			name: 'name',
			type: 'string',
			default: '',
			description: 'Full legal name',
		},
		{
			displayName: 'Type',
			name: 'type',
			type: 'options',
			options: [
				{ name: 'Customer', value: 'Customer' },
				{ name: 'Prospect', value: 'Prospect' },
				{ name: 'Target', value: 'Target' },
				{ name: 'Partner', value: 'Partner' },
				{ name: 'Supplier', value: 'Supplier' },
				{ name: 'Service Provider', value: 'ServiceProvider' },
				{ name: 'Investor', value: 'Investor' },
				{ name: 'Competitor', value: 'Competitor' },
				{ name: 'Government Agency', value: 'GovernmentAgency' },
				{ name: 'Educational Institution', value: 'EducationalInstitution' },
			],
			default: 'Customer',
			description: 'Type of organization',
		},
		{
			displayName: 'Color',
			name: 'color',
			type: 'string',
			default: '',
			placeholder: '#FF5733',
			description: 'Hex color code',
		},
		{
			displayName: 'Short Name',
			name: 'shortName',
			type: 'string',
			default: '',
			description: '3-5 character abbreviation',
		},
		{
			displayName: 'Icon',
			name: 'icon',
			type: 'string',
			default: '',
			description: 'Icon identifier',
		},
		{
			displayName: 'Legal Form',
			name: 'legalForm',
			type: 'string',
			default: '',
			description: 'Legal form',
		},
		{
			displayName: 'Short Description',
			name: 'shortDescription',
			type: 'string',
			default: '',
			description: 'Brief description',
		},
		{
			displayName: 'Start of Collaboration',
			name: 'startOfCollaboration',
			type: 'string',
			default: '',
			placeholder: '2025-01-15',
			description: 'Date YYYY-MM-DD',
		},
		{
			displayName: 'Logo ID',
			name: 'logoId',
			type: 'string',
			default: '',
			description: 'Logo file ID',
		},
		{
			displayName: 'Street',
			name: 'addressStreet',
			type: 'string',
			default: '',
			description: 'Street name',
		},
		{
			displayName: 'House Number',
			name: 'addressHouseNumber',
			type: 'string',
			default: '',
			description: 'House number',
		},
		{
			displayName: 'ZIP Code',
			name: 'addressZip',
			type: 'string',
			default: '',
			description: 'Postal/ZIP code',
		},
		{
			displayName: 'City',
			name: 'addressCity',
			type: 'string',
			default: '',
			description: 'City name',
		},
		{
			displayName: 'Country',
			name: 'addressCountry',
			type: 'string',
			default: '',
			description: 'ISO alpha-2 country code',
		},
		{
			displayName: 'Phone Number',
			name: 'phoneNumber',
			type: 'string',
			default: '',
			description: 'Phone number',
		},
		{
			displayName: 'Fax Number',
			name: 'faxNumber',
			type: 'string',
			default: '',
			description: 'Fax number',
		},
		{
			displayName: 'Email',
			name: 'email',
			type: 'string',
			default: '',
			description: 'Email address',
		},
		{
			displayName: 'Website',
			name: 'website',
			type: 'string',
			default: '',
			description: 'Website URL',
		},
		{
			displayName: 'Tax Number',
			name: 'taxNumber',
			type: 'string',
			default: '',
			description: 'Tax identification number',
		},
		{
			displayName: 'Registration Number',
			name: 'registrationNumber',
			type: 'string',
			default: '',
			description: 'Company registration number',
		},
		{
			displayName: 'Registration Court',
			name: 'registrationCourt',
			type: 'string',
			default: '',
			description: 'Registration court',
		},
		{
			displayName: 'Hour Rate',
			name: 'hourRate',
			type: 'number',
			default: 0,
			description: 'Hourly rate',
		},
		{
			displayName: 'Invoice Due Days',
			name: 'invoiceDueDays',
			type: 'number',
			default: 14,
			description: 'Days until due',
		},
		{
			displayName: 'Enable Reminder Fee',
			name: 'enableInvoiceReminderFee',
			type: 'boolean',
			default: false,
			description: 'Enable reminder fees',
		},
		{
			displayName: 'Reminder Fee',
			name: 'invoiceReminderFee',
			type: 'number',
			default: 5,
			description: 'Reminder fee amount',
		},
		{
			displayName: 'Enable Interest',
			name: 'enableInvoiceInterest',
			type: 'boolean',
			default: false,
			description: 'Enable interest',
		},
		{
			displayName: 'Base Interest Rate',
			name: 'baseInvoiceInterest',
			type: 'number',
			default: 3.62,
			description: 'Base interest rate %',
		},
		{
			displayName: 'Invoice Interest Rate',
			name: 'invoiceInterest',
			type: 'number',
			default: 9,
			description: 'Invoice interest rate %',
		},
		{
			displayName: 'Invoice Language',
			name: 'invoiceLanguage',
			type: 'string',
			default: '',
			description: 'Language code',
		},
		{
			displayName: 'Enable TOC',
			name: 'projectDocumentEnableToc',
			type: 'boolean',
			default: false,
			description: 'Enable table of contents',
		},
		{
			displayName: 'Title Page',
			name: 'projectDocumentTitlePage',
			type: 'boolean',
			default: false,
			description: 'Include title page',
		},
		{
			displayName: 'Heading Style',
			name: 'projectDocumentHeadingStyle',
			type: 'string',
			default: '',
			description: 'Heading style',
		},
		{
			displayName: 'Default Contact User ID',
			name: 'projectDocumentDefaultContactUserId',
			type: 'string',
			default: '',
			description: 'Default contact UUID',
		},
	],
},

// ----------------------------------
//         Overtime Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['overtime'],
		},
	},
	options: [
		{
			name: 'Get Compensation History',
			value: 'getOvertimeCompensationHistory',
			description: 'Get overtime compensation history',
			action: 'Get overtime compensation history',
		},
		{
			name: 'Get Stats',
			value: 'getOvertimeStats',
			description: 'Get overtime statistics for current employee',
			action: 'Get overtime statistics',
		},
	],
	default: 'getOvertimeStats',
},

// ----------------------------------
//         Overtime: Get Compensation History
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['overtime'],
			operation: ['getOvertimeCompensationHistory'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['overtime'],
			operation: ['getOvertimeCompensationHistory'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['overtime'],
			operation: ['getOvertimeCompensationHistory'],
		},
	},
	default: 1,
	description: 'Page number',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['overtime'],
			operation: ['getOvertimeCompensationHistory'],
		},
	},
	default: 50,
	description: 'Items per page',
},

// ----------------------------------
//         Organization Member Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['organizationMember'],
		},
	},
	options: [
		{
			name: 'Create',
			value: 'createOrganizationMember',
			description: 'Create external contact for an organization',
			action: 'Create organization member',
		},
		{
			name: 'Delete',
			value: 'deleteOrganizationMember',
			description: 'Soft delete member and associated user account',
			action: 'Delete organization member',
		},
		{
			name: 'Get',
			value: 'getOrganizationMember',
			description: 'Get complete member details',
			action: 'Get organization member',
		},
		{
			name: 'Get Many',
			value: 'getOrganizationMembers',
			description: 'Get all organization members (external contacts)',
			action: 'Get organization members',
		},
		{
			name: 'Update',
			value: 'updateOrganizationMember',
			description: 'Partial update - only provided fields change',
			action: 'Update organization member',
		},
	],
	default: 'getOrganizationMembers',
},

// ----------------------------------
//         Organization Member: Get/Update/Delete
// ----------------------------------
{
	displayName: 'Member ID',
	name: 'memberId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['getOrganizationMember', 'updateOrganizationMember', 'deleteOrganizationMember'],
		},
	},
	default: '',
	description: 'Organization Member ID (UUID)',
},

// ----------------------------------
//         Organization Member: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['getOrganizationMembers'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['getOrganizationMembers'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['getOrganizationMembers'],
		},
	},
	default: 1,
	description: 'Page number (1-based)',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['getOrganizationMembers'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Quick Search',
	name: 'quickSearch',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['getOrganizationMembers'],
		},
	},
	default: '',
	description: 'Search firstName, lastName, email',
},
{
	displayName: 'Organization',
	name: 'organizationId',
	type: 'options',
	typeOptions: {
		loadOptionsMethod: 'loadProjects',
	},
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['getOrganizationMembers'],
		},
	},
	default: '',
	description: 'Filter by organization',
},

// ----------------------------------
//         Organization Member: Create Required
// ----------------------------------
{
	displayName: 'Organization ID',
	name: 'organizationId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['createOrganizationMember'],
		},
	},
	default: '',
	description: 'Organization UUID',
},
{
	displayName: 'First Name',
	name: 'firstName',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['createOrganizationMember'],
		},
	},
	default: '',
	description: 'First name',
},
{
	displayName: 'Last Name',
	name: 'lastName',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['createOrganizationMember'],
		},
	},
	default: '',
	description: 'Last name',
},
{
	displayName: 'Email',
	name: 'email',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['createOrganizationMember'],
		},
	},
	default: '',
	placeholder: 'contact@example.com',
	description: 'Email address (unique, used for login)',
},
{
	displayName: 'Role ID',
	name: 'roleId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['createOrganizationMember'],
		},
	},
	default: '',
	placeholder: 'workspace-id_guest_',
	description: 'User role ID',
},

// ----------------------------------
//         Organization Member: Create/Update Optional
// ----------------------------------
{
	displayName: 'Basic Fields',
	name: 'basicFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['createOrganizationMember'],
		},
	},
	options: [
		{
			displayName: 'Is Active',
			name: 'isActive',
			type: 'boolean',
			default: true,
			description: 'Whether member is active',
		},
		{
			displayName: 'Can Login',
			name: 'canLogin',
			type: 'boolean',
			default: false,
			description: 'Whether member can login. If true, creates user account and sends invitation email.',
		},
		{
			displayName: 'Position',
			name: 'position',
			type: 'string',
			default: '',
			description: 'Job title',
		},
		{
			displayName: 'Title',
			name: 'title',
			type: 'string',
			default: '',
			placeholder: 'Dr.',
			description: 'Salutation (Dr., Prof., etc.)',
		},
		{
			displayName: 'Degree',
			name: 'degree',
			type: 'string',
			default: '',
			description: 'Academic degree',
		},
		{
			displayName: 'Gender',
			name: 'gender',
			type: 'options',
			options: [
				{ name: 'Male', value: 'Male' },
				{ name: 'Female', value: 'Female' },
			],
			default: 'Male',
			description: 'Gender',
		},
		{
			displayName: 'Birth Date',
			name: 'birthDate',
			type: 'string',
			default: '',
			placeholder: '1980-05-15',
			description: 'Date of birth (YYYY-MM-DD)',
		},
		{
			displayName: 'Avatar ID',
			name: 'avatarId',
			type: 'string',
			default: '',
			description: 'Avatar file ID from /workspace/upload',
		},
	],
},
{
	displayName: 'Contact Fields',
	name: 'contactFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['createOrganizationMember'],
		},
	},
	options: [
		{
			displayName: 'Street',
			name: 'addressStreet',
			type: 'string',
			default: '',
			description: 'Street name',
		},
		{
			displayName: 'House Number',
			name: 'addressHouseNumber',
			type: 'string',
			default: '',
			description: 'House number',
		},
		{
			displayName: 'ZIP Code',
			name: 'addressZip',
			type: 'string',
			default: '',
			description: 'Postal/ZIP code',
		},
		{
			displayName: 'City',
			name: 'addressCity',
			type: 'string',
			default: '',
			description: 'City name',
		},
		{
			displayName: 'Country',
			name: 'addressCountry',
			type: 'string',
			default: '',
			placeholder: 'DE',
			description: 'ISO 3166-1 alpha-2 country code',
		},
		{
			displayName: 'Phone',
			name: 'phone',
			type: 'string',
			default: '',
			description: 'Phone number',
		},
		{
			displayName: 'Social Network Link',
			name: 'socialNetworkLink',
			type: 'string',
			default: '',
			placeholder: 'https://linkedin.com/in/...',
			description: 'LinkedIn, etc.',
		},
	],
},
{
	displayName: 'Personality Fields',
	name: 'personalityFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['createOrganizationMember'],
		},
	},
	options: [
		{
			displayName: 'Influence Level',
			name: 'influenceLevel',
			type: 'options',
			options: [
				{ name: 'Low', value: 'Low' },
				{ name: 'Medium', value: 'Medium' },
				{ name: 'High', value: 'High' },
				{ name: 'Dominant', value: 'Dominant' },
			],
			default: 'Medium',
			description: 'Influence level in organization',
		},
		{
			displayName: 'Attitude Level',
			name: 'attitudeLevel',
			type: 'options',
			options: [
				{ name: 'Enthusiastic', value: 'Enthusiastic' },
				{ name: 'Well Meaning', value: 'WellMeaning' },
				{ name: 'Neutral', value: 'Neutral' },
				{ name: 'Opposing', value: 'Opposing' },
			],
			default: 'Neutral',
			description: 'Attitude towards collaboration',
		},
		{
			displayName: 'Personality Type',
			name: 'personalityType',
			type: 'options',
			options: [
				{ name: 'Dominant', value: 'Dominant' },
				{ name: 'Conscientious', value: 'Conscientious' },
				{ name: 'Steady', value: 'Steady' },
				{ name: 'Initiative', value: 'Initiative' },
			],
			default: 'Steady',
			description: 'DISC personality type',
		},
	],
},

// ----------------------------------
//         Organization Member: Update
// ----------------------------------
{
	displayName: 'Update Fields',
	name: 'updateFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['organizationMember'],
			operation: ['updateOrganizationMember'],
		},
	},
	options: [
		{
			displayName: 'First Name',
			name: 'firstName',
			type: 'string',
			default: '',
			description: 'First name',
		},
		{
			displayName: 'Last Name',
			name: 'lastName',
			type: 'string',
			default: '',
			description: 'Last name',
		},
		{
			displayName: 'Email',
			name: 'email',
			type: 'string',
			default: '',
			description: 'Email address',
		},
		{
			displayName: 'Role ID',
			name: 'roleId',
			type: 'string',
			default: '',
			description: 'User role ID',
		},
		{
			displayName: 'Is Active',
			name: 'isActive',
			type: 'boolean',
			default: true,
			description: 'Member is active',
		},
		{
			displayName: 'Can Login',
			name: 'canLogin',
			type: 'boolean',
			default: false,
			description: 'Can login (creates/activates user account)',
		},
		{
			displayName: 'Position',
			name: 'position',
			type: 'string',
			default: '',
			description: 'Job title',
		},
		{
			displayName: 'Title',
			name: 'title',
			type: 'string',
			default: '',
			description: 'Salutation',
		},
		{
			displayName: 'Degree',
			name: 'degree',
			type: 'string',
			default: '',
			description: 'Academic degree',
		},
		{
			displayName: 'Gender',
			name: 'gender',
			type: 'options',
			options: [
				{ name: 'Male', value: 'Male' },
				{ name: 'Female', value: 'Female' },
			],
			default: 'Male',
			description: 'Gender',
		},
		{
			displayName: 'Birth Date',
			name: 'birthDate',
			type: 'string',
			default: '',
			description: 'Date of birth (YYYY-MM-DD)',
		},
		{
			displayName: 'Avatar ID',
			name: 'avatarId',
			type: 'string',
			default: '',
			description: 'Avatar file ID',
		},
		{
			displayName: 'Street',
			name: 'addressStreet',
			type: 'string',
			default: '',
			description: 'Street name',
		},
		{
			displayName: 'House Number',
			name: 'addressHouseNumber',
			type: 'string',
			default: '',
			description: 'House number',
		},
		{
			displayName: 'ZIP Code',
			name: 'addressZip',
			type: 'string',
			default: '',
			description: 'Postal/ZIP code',
		},
		{
			displayName: 'City',
			name: 'addressCity',
			type: 'string',
			default: '',
			description: 'City name',
		},
		{
			displayName: 'Country',
			name: 'addressCountry',
			type: 'string',
			default: '',
			description: 'ISO alpha-2 country code',
		},
		{
			displayName: 'Phone',
			name: 'phone',
			type: 'string',
			default: '',
			description: 'Phone number',
		},
		{
			displayName: 'Social Network Link',
			name: 'socialNetworkLink',
			type: 'string',
			default: '',
			description: 'LinkedIn, etc.',
		},
		{
			displayName: 'Influence Level',
			name: 'influenceLevel',
			type: 'options',
			options: [
				{ name: 'Low', value: 'Low' },
				{ name: 'Medium', value: 'Medium' },
				{ name: 'High', value: 'High' },
				{ name: 'Dominant', value: 'Dominant' },
			],
			default: 'Medium',
			description: 'Influence level',
		},
		{
			displayName: 'Attitude Level',
			name: 'attitudeLevel',
			type: 'options',
			options: [
				{ name: 'Enthusiastic', value: 'Enthusiastic' },
				{ name: 'Well Meaning', value: 'WellMeaning' },
				{ name: 'Neutral', value: 'Neutral' },
				{ name: 'Opposing', value: 'Opposing' },
			],
			default: 'Neutral',
			description: 'Attitude level',
		},
		{
			displayName: 'Personality Type',
			name: 'personalityType',
			type: 'options',
			options: [
				{ name: 'Dominant', value: 'Dominant' },
				{ name: 'Conscientious', value: 'Conscientious' },
				{ name: 'Steady', value: 'Steady' },
				{ name: 'Initiative', value: 'Initiative' },
			],
			default: 'Steady',
			description: 'DISC personality type',
		},
	],
},

// ----------------------------------
//         Organization Member Journal Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['organizationMemberJournal'],
		},
	},
	options: [
		{
			name: 'Create',
			value: 'createMemberJournalEntry',
			description: 'Create journal entry for an organization member',
			action: 'Create journal entry',
		},
		{
			name: 'Delete',
			value: 'deleteMemberJournalEntry',
			description: 'Soft delete journal entry',
			action: 'Delete journal entry',
		},
		{
			name: 'Get',
			value: 'getMemberJournalEntry',
			description: 'Get complete journal entry details',
			action: 'Get journal entry',
		},
		{
			name: 'Get Many',
			value: 'getMemberJournalEntries',
			description: 'Get journal entries for organization members',
			action: 'Get journal entries',
		},
		{
			name: 'Update',
			value: 'updateMemberJournalEntry',
			description: 'Partial update journal entry',
			action: 'Update journal entry',
		},
	],
	default: 'getMemberJournalEntries',
},

// ----------------------------------
//         Organization Member Journal: Get/Update/Delete
// ----------------------------------
{
	displayName: 'Journal Entry ID',
	name: 'journalEntryId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['organizationMemberJournal'],
			operation: ['getMemberJournalEntry', 'updateMemberJournalEntry', 'deleteMemberJournalEntry'],
		},
	},
	default: '',
	description: 'Journal Entry ID (UUID)',
},

// ----------------------------------
//         Organization Member Journal: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['organizationMemberJournal'],
			operation: ['getMemberJournalEntries'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['organizationMemberJournal'],
			operation: ['getMemberJournalEntries'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['organizationMemberJournal'],
			operation: ['getMemberJournalEntries'],
		},
	},
	default: 1,
	description: 'Page number (1-based)',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['organizationMemberJournal'],
			operation: ['getMemberJournalEntries'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Member ID',
	name: 'memberId',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['organizationMemberJournal'],
			operation: ['getMemberJournalEntries', 'createMemberJournalEntry'],
		},
	},
	required: true,
	default: '',
	description: 'Organization member UUID',
},
{
	displayName: 'Mood',
	name: 'mood',
	type: 'options',
	options: [
		{ name: 'All', value: '' },
		{ name: 'Happy 😊', value: 'Happy' },
		{ name: 'Neutral 😐', value: 'Neutral' },
		{ name: 'Sad 😞', value: 'Sad' },
	],
	displayOptions: {
		show: {
			resource: ['organizationMemberJournal'],
			operation: ['getMemberJournalEntries'],
		},
	},
	default: '',
	description: 'Filter by mood',
},

// ----------------------------------
//         Organization Member Journal: Create/Update
// ----------------------------------
{
	displayName: 'Content',
	name: 'body',
	type: 'string',
	typeOptions: {
		rows: 4,
	},
	required: true,
	displayOptions: {
		show: {
			resource: ['organizationMemberJournal'],
			operation: ['createMemberJournalEntry'],
		},
	},
	default: '',
	description: 'Rich text content (HTML or Markdown)',
},
{
	displayName: 'Mood',
	name: 'mood',
	type: 'options',
	options: [
		{ name: 'Happy 😊', value: 'Happy' },
		{ name: 'Neutral 😐', value: 'Neutral' },
		{ name: 'Sad 😞', value: 'Sad' },
	],
	displayOptions: {
		show: {
			resource: ['organizationMemberJournal'],
			operation: ['createMemberJournalEntry'],
		},
	},
	default: 'Neutral',
	description: 'Mood for this entry',
},
{
	displayName: 'Reminder',
	name: 'reminder',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['organizationMemberJournal'],
			operation: ['createMemberJournalEntry'],
		},
	},
	default: '',
	placeholder: '2025-02-15',
	description: 'Reminder date (YYYY-MM-DD)',
},
{
	displayName: 'Update Fields',
	name: 'updateFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['organizationMemberJournal'],
			operation: ['updateMemberJournalEntry'],
		},
	},
	options: [
		{
			displayName: 'Member ID',
			name: 'memberId',
			type: 'string',
			default: '',
			description: 'Change associated member',
		},
		{
			displayName: 'Content',
			name: 'body',
			type: 'string',
			typeOptions: {
				rows: 4,
			},
			default: '',
			description: 'Updated content',
		},
		{
			displayName: 'Mood',
			name: 'mood',
			type: 'options',
			options: [
				{ name: 'Happy 😊', value: 'Happy' },
				{ name: 'Neutral 😐', value: 'Neutral' },
				{ name: 'Sad 😞', value: 'Sad' },
			],
			default: 'Neutral',
			description: 'Mood',
		},
		{
			displayName: 'Reminder',
			name: 'reminder',
			type: 'string',
			default: '',
			description: 'Reminder date (YYYY-MM-DD) or empty to clear',
		},
	],
},

// ----------------------------------
//         Potential Invoice Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['potentialInvoice'],
		},
	},
	options: [
		{
			name: 'Get',
			value: 'getPotentialInvoice',
			description: 'Get complete details of a potential invoice including all billable items',
			action: 'Get potential invoice',
		},
		{
			name: 'Get Many',
			value: 'getPotentialInvoices',
			description: 'Get all billable items ready to be invoiced (invoice drafts)',
			action: 'Get potential invoices',
		},
		{
			name: 'Update',
			value: 'updatePotentialInvoice',
			description: 'Update potential invoice settings (billed dates, contact)',
			action: 'Update potential invoice',
		},
	],
	default: 'getPotentialInvoices',
},

// ----------------------------------
//         Potential Invoice: Get/Update
// ----------------------------------
{
	displayName: 'Potential Invoice ID',
	name: 'potentialInvoiceId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['potentialInvoice'],
			operation: ['getPotentialInvoice', 'updatePotentialInvoice'],
		},
	},
	default: '',
	placeholder: 'SingleProject::0e9d033a-ab41-4212-8637-66c4e3b01fe2::2025-10-01::2025-10-31',
	description: 'Potential Invoice ID. Format: {type}::{projectId}::{dateFrom}::{dateTo}',
},

// ----------------------------------
//         Potential Invoice: Update
// ----------------------------------
{
	displayName: 'Billed From',
	name: 'billedFrom',
	type: 'string',
	required: false,
	displayOptions: {
		show: {
			resource: ['potentialInvoice'],
			operation: ['updatePotentialInvoice'],
		},
	},
	default: '',
	placeholder: '2025-10-01',
	description: 'Start date shown on invoice (YYYY-MM-DD). Can differ from service period.',
},
{
	displayName: 'Billed To',
	name: 'billedTo',
	type: 'string',
	required: false,
	displayOptions: {
		show: {
			resource: ['potentialInvoice'],
			operation: ['updatePotentialInvoice'],
		},
	},
	default: '',
	placeholder: '2025-10-31',
	description: 'End date shown on invoice (YYYY-MM-DD). Can differ from service period.',
},
{
	displayName: 'Contact ID',
	name: 'contactId',
	type: 'string',
	required: false,
	displayOptions: {
		show: {
			resource: ['potentialInvoice'],
			operation: ['updatePotentialInvoice'],
		},
	},
	default: '',
	description: 'Invoice recipient ID (UUID). Leave empty to clear.',
},

// ----------------------------------
//         Project Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['project'],
		},
	},
	options: [
		{
			name: 'Create',
			value: 'createProject',
			description: 'Create a new project',
			action: 'Create project',
		},
		{
			name: 'Delete',
			value: 'deleteProject',
			description: 'Soft delete project (archives it)',
			action: 'Delete project',
		},
		{
			name: 'Get',
			value: 'getProject',
			description: 'Get complete project details including teams, users, task types',
			action: 'Get project',
		},
		{
			name: 'Get Categories',
			value: 'getProjectCategories',
			description: 'List all project categories',
			action: 'Get project categories',
		},
		{
			name: 'Get Many',
			value: 'getProjects',
			description: 'Get all projects (internal and external)',
			action: 'Get projects',
		},
		{
			name: 'Get Phases',
			value: 'getProjectPhases',
			description: 'List all project phases',
			action: 'Get project phases',
		},
		{
			name: 'Get Statuses',
			value: 'getProjectStatuses',
			description: 'List all project statuses',
			action: 'Get project statuses',
		},
		{
			name: 'Update',
			value: 'updateProject',
			description: 'Partial update - only provided fields change',
			action: 'Update project',
		},
	],
	default: 'getProjects',
},

// ----------------------------------
//         Project: Get/Update/Delete
// ----------------------------------
{
	displayName: 'Project ID',
	name: 'projectId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['getProject', 'updateProject', 'deleteProject'],
		},
	},
	default: '',
	description: 'Project UUID',
},

// ----------------------------------
//         Project: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['getProjects'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['getProjects'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['getProjects'],
		},
	},
	default: 1,
	description: 'Page number (1-based)',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['getProjects'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Quick Search',
	name: 'quickSearch',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['getProjects'],
		},
	},
	default: '',
	description: 'Search name, shortName, organization name',
},
{
	displayName: 'Project Type',
	name: 'projectType',
	type: 'options',
	options: [
		{ name: 'All', value: '' },
		{ name: 'Single', value: 'Single' },
		{ name: 'Support', value: 'Support' },
	],
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['getProjects'],
		},
	},
	default: '',
	description: 'Filter by project type',
},
{
	displayName: 'Value Group',
	name: 'valueGroup',
	type: 'options',
	options: [
		{ name: 'All', value: '' },
		{ name: 'Direct Value', value: 'DirectValue' },
		{ name: 'Indirect Value', value: 'IndirectValue' },
		{ name: 'Non Value', value: 'NonValue' },
		{ name: 'Waste', value: 'Waste' },
	],
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['getProjects'],
		},
	},
	default: '',
	description: 'Filter by value group',
},
{
	displayName: 'Is Archived',
	name: 'isArchived',
	type: 'options',
	options: [
		{ name: 'All', value: '' },
		{ name: 'Active Only', value: 'false' },
		{ name: 'Archived Only', value: 'true' },
	],
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['getProjects'],
		},
	},
	default: '',
	description: 'Filter archived projects',
},

// ----------------------------------
//         Project: Create Required
// ----------------------------------
{
	displayName: 'Name',
	name: 'name',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['createProject'],
		},
	},
	default: '',
	description: 'Project name',
},
{
	displayName: 'Type',
	name: 'type',
	type: 'options',
	options: [
		{ name: 'Single', value: 'Single' },
		{ name: 'Support', value: 'Support' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['createProject'],
		},
	},
	default: 'Single',
	description: 'Project type',
},
{
	displayName: 'Value Group',
	name: 'valueGroup',
	type: 'options',
	options: [
		{ name: 'Direct Value', value: 'DirectValue' },
		{ name: 'Indirect Value', value: 'IndirectValue' },
		{ name: 'Non Value', value: 'NonValue' },
		{ name: 'Waste', value: 'Waste' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['createProject'],
		},
	},
	default: 'DirectValue',
	description: 'Value group classification',
},
{
	displayName: 'Category',
	name: 'categoryId',
	type: 'options',
	typeOptions: {
		loadOptionsMethod: 'loadProjectCategories',
	},
	required: true,
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['createProject'],
		},
	},
	default: '',
	description: 'Project category',
},
{
	displayName: 'Status',
	name: 'statusId',
	type: 'options',
	typeOptions: {
		loadOptionsMethod: 'loadProjectStatuses',
	},
	required: true,
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['createProject'],
		},
	},
	default: '',
	description: 'Project status',
},

// ----------------------------------
//         Project: Create/Update Optional
// ----------------------------------
{
	displayName: 'Classification Fields',
	name: 'classificationFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['createProject'],
		},
	},
	options: [
		{
			displayName: 'Phase',
			name: 'phaseId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadProjectPhases',
			},
			default: '',
			description: 'Project phase (required for external single projects)',
		},
		{
			displayName: 'Organization ID',
			name: 'organizationId',
			type: 'string',
			default: '',
			description: 'Organization UUID (required for external projects, null for internal)',
		},
	],
},
{
	displayName: 'Details Fields',
	name: 'detailsFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['createProject'],
		},
	},
	options: [
		{
			displayName: 'Description',
			name: 'description',
			type: 'string',
			typeOptions: {
				rows: 4,
			},
			default: '',
			description: 'Rich text description (HTML or Markdown)',
		},
		{
			displayName: 'Icon',
			name: 'icon',
			type: 'string',
			default: '',
			placeholder: '🚀',
			description: 'Emoji or icon',
		},
		{
			displayName: 'Guest Access',
			name: 'guestAccess',
			type: 'boolean',
			default: false,
			description: 'Enable guest access (external projects only)',
		},
		{
			displayName: 'Deadline',
			name: 'deadline',
			type: 'dateTime',
			default: '',
			description: 'Project deadline',
		},
	],
},
{
	displayName: 'Responsibility Fields',
	name: 'responsibilityFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['createProject'],
		},
	},
	options: [
		{
			displayName: 'Default Accountable',
			name: 'defaultAccountableId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadEmployees',
			},
			default: '',
			description: 'Default accountable user for tasks',
		},
		{
			displayName: 'Responsible',
			name: 'responsibleId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadEmployees',
			},
			default: '',
			description: 'Project responsible user',
		},
	],
},
{
	displayName: 'Team Fields',
	name: 'teamFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['createProject'],
		},
	},
	options: [
		{
			displayName: 'Users',
			name: 'users',
			type: 'string',
			default: '',
			placeholder: 'uuid1,uuid2,uuid3',
			description: 'Comma-separated user UUIDs',
		},
		{
			displayName: 'Teams',
			name: 'teams',
			type: 'string',
			default: '',
			placeholder: 'uuid1,uuid2,uuid3',
			description: 'Comma-separated team UUIDs',
		},
	],
},
{
	displayName: 'Config Fields',
	name: 'configFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['createProject'],
		},
	},
	options: [
		{
			displayName: 'Task Types',
			name: 'taskTypes',
			type: 'string',
			default: '',
			placeholder: 'uuid1,uuid2,uuid3',
			description: 'Comma-separated task type UUIDs',
		},
		{
			displayName: 'Activities',
			name: 'activities',
			type: 'string',
			default: '',
			placeholder: 'uuid1,uuid2,uuid3',
			description: 'Comma-separated activity UUIDs',
		},
		{
			displayName: 'Tags',
			name: 'tags',
			type: 'string',
			default: '',
			placeholder: 'tag1,tag2,tag3',
			description: 'Comma-separated tag strings',
		},
		{
			displayName: 'Enable Express Quotations',
			name: 'enableExpressQuotations',
			type: 'boolean',
			default: false,
			description: 'Enable express quotations (external projects only)',
		},
	],
},

// ----------------------------------
//         Project: Update
// ----------------------------------
{
	displayName: 'Update Fields',
	name: 'updateFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['project'],
			operation: ['updateProject'],
		},
	},
	options: [
		{
			displayName: 'Name',
			name: 'name',
			type: 'string',
			default: '',
			description: 'Project name',
		},
		{
			displayName: 'Type',
			name: 'type',
			type: 'options',
			options: [
				{ name: 'Single', value: 'Single' },
				{ name: 'Support', value: 'Support' },
			],
			default: 'Single',
			description: 'Project type',
		},
		{
			displayName: 'Value Group',
			name: 'valueGroup',
			type: 'options',
			options: [
				{ name: 'Direct Value', value: 'DirectValue' },
				{ name: 'Indirect Value', value: 'IndirectValue' },
				{ name: 'Non Value', value: 'NonValue' },
				{ name: 'Waste', value: 'Waste' },
			],
			default: 'DirectValue',
			description: 'Value group',
		},
		{
			displayName: 'Category',
			name: 'categoryId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadProjectCategories',
			},
			default: '',
			description: 'Project category',
		},
		{
			displayName: 'Status',
			name: 'statusId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadProjectStatuses',
			},
			default: '',
			description: 'Project status',
		},
		{
			displayName: 'Phase',
			name: 'phaseId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadProjectPhases',
			},
			default: '',
			description: 'Project phase',
		},
		{
			displayName: 'Organization ID',
			name: 'organizationId',
			type: 'string',
			default: '',
			description: 'Organization UUID (null for internal projects)',
		},
		{
			displayName: 'Description',
			name: 'description',
			type: 'string',
			typeOptions: {
				rows: 4,
			},
			default: '',
			description: 'Project description',
		},
		{
			displayName: 'Icon',
			name: 'icon',
			type: 'string',
			default: '',
			description: 'Emoji or icon',
		},
		{
			displayName: 'Guest Access',
			name: 'guestAccess',
			type: 'boolean',
			default: false,
			description: 'Enable guest access',
		},
		{
			displayName: 'Deadline',
			name: 'deadline',
			type: 'dateTime',
			default: '',
			description: 'Project deadline',
		},
		{
			displayName: 'Default Accountable',
			name: 'defaultAccountableId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadEmployees',
			},
			default: '',
			description: 'Default accountable user',
		},
		{
			displayName: 'Responsible',
			name: 'responsibleId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadEmployees',
			},
			default: '',
			description: 'Project responsible user',
		},
		{
			displayName: 'Users',
			name: 'users',
			type: 'string',
			default: '',
			description: 'Comma-separated user UUIDs (replaces all)',
		},
		{
			displayName: 'Teams',
			name: 'teams',
			type: 'string',
			default: '',
			description: 'Comma-separated team UUIDs (replaces all)',
		},
		{
			displayName: 'Task Types',
			name: 'taskTypes',
			type: 'string',
			default: '',
			description: 'Comma-separated task type UUIDs (replaces all)',
		},
		{
			displayName: 'Activities',
			name: 'activities',
			type: 'string',
			default: '',
			description: 'Comma-separated activity UUIDs (replaces all)',
		},
		{
			displayName: 'Tags',
			name: 'tags',
			type: 'string',
			default: '',
			description: 'Comma-separated tag strings (replaces all)',
		},
		{
			displayName: 'Enable Express Quotations',
			name: 'enableExpressQuotations',
			type: 'boolean',
			default: false,
			description: 'Enable express quotations',
		},
	],
},

// ----------------------------------
//         Project Documentation Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['projectDocumentation'],
		},
	},
	options: [
		{
			name: 'Get',
			value: 'getProjectDocumentationArticle',
			description: 'Get full documentation article with HTML content',
			action: 'Get documentation article',
		},
		{
			name: 'Get Many',
			value: 'getProjectDocumentation',
			description: 'List all project documentation articles',
			action: 'Get documentation articles',
		},
	],
	default: 'getProjectDocumentation',
},

// ----------------------------------
//         Project Documentation: Get
// ----------------------------------
{
	displayName: 'Documentation ID',
	name: 'documentationId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['projectDocumentation'],
			operation: ['getProjectDocumentationArticle'],
		},
	},
	default: '',
	description: 'Article UUID',
},

// ----------------------------------
//         Project Documentation: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['projectDocumentation'],
			operation: ['getProjectDocumentation'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['projectDocumentation'],
			operation: ['getProjectDocumentation'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['projectDocumentation'],
			operation: ['getProjectDocumentation'],
		},
	},
	default: 1,
	description: 'Page number (1-based)',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['projectDocumentation'],
			operation: ['getProjectDocumentation'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Quick Search',
	name: 'quickSearch',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['projectDocumentation'],
			operation: ['getProjectDocumentation'],
		},
	},
	default: '',
	description: 'Search by title',
},
{
	displayName: 'Project ID',
	name: 'projectId',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['projectDocumentation'],
			operation: ['getProjectDocumentation'],
		},
	},
	default: '',
	description: 'Filter by project UUID',
},

// ----------------------------------
//         Project Journal Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['projectJournal'],
		},
	},
	options: [
		{
			name: 'Create',
			value: 'createProjectJournalEntry',
			description: 'Create a journal entry for a project',
			action: 'Create journal entry',
		},
		{
			name: 'Get',
			value: 'getProjectJournalEntry',
			description: 'Get full journal entry details',
			action: 'Get journal entry',
		},
		{
			name: 'Get Many',
			value: 'getProjectJournalEntries',
			description: 'List project journal entries (events, feedback, risks)',
			action: 'Get journal entries',
		},
	],
	default: 'getProjectJournalEntries',
},

// ----------------------------------
//         Project Journal: Get
// ----------------------------------
{
	displayName: 'Journal Entry ID',
	name: 'journalEntryId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['projectJournal'],
			operation: ['getProjectJournalEntry'],
		},
	},
	default: '',
	description: 'Entry UUID',
},

// ----------------------------------
//         Project Journal: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['projectJournal'],
			operation: ['getProjectJournalEntries'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['projectJournal'],
			operation: ['getProjectJournalEntries'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['projectJournal'],
			operation: ['getProjectJournalEntries'],
		},
	},
	default: 1,
	description: 'Page number (1-based)',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['projectJournal'],
			operation: ['getProjectJournalEntries'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Project ID',
	name: 'projectId',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['projectJournal'],
			operation: ['getProjectJournalEntries'],
		},
	},
	default: '',
	description: 'Filter by project UUID',
},
{
	displayName: 'Mood',
	name: 'mood',
	type: 'options',
	options: [
		{ name: 'All', value: '' },
		{ name: 'Happy 😊', value: 'Happy' },
		{ name: 'Neutral 😐', value: 'Neutral' },
		{ name: 'Sad 😞', value: 'Sad' },
	],
	displayOptions: {
		show: {
			resource: ['projectJournal'],
			operation: ['getProjectJournalEntries'],
		},
	},
	default: '',
	description: 'Filter by mood',
},

// ----------------------------------
//         Project Journal: Create
// ----------------------------------
{
	displayName: 'Project ID',
	name: 'projectId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['projectJournal'],
			operation: ['createProjectJournalEntry'],
		},
	},
	default: '',
	description: 'Project UUID',
},
{
	displayName: 'Content',
	name: 'body',
	type: 'string',
	typeOptions: {
		rows: 4,
	},
	required: true,
	displayOptions: {
		show: {
			resource: ['projectJournal'],
			operation: ['createProjectJournalEntry'],
		},
	},
	default: '',
	description: 'Rich text content (HTML or Markdown)',
},
{
	displayName: 'Mood',
	name: 'mood',
	type: 'options',
	options: [
		{ name: 'Happy 😊', value: 'Happy' },
		{ name: 'Neutral 😐', value: 'Neutral' },
		{ name: 'Sad 😞', value: 'Sad' },
	],
	displayOptions: {
		show: {
			resource: ['projectJournal'],
			operation: ['createProjectJournalEntry'],
		},
	},
	default: 'Neutral',
	description: 'Mood for this entry',
},
{
	displayName: 'Reminder',
	name: 'reminder',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['projectJournal'],
			operation: ['createProjectJournalEntry'],
		},
	},
	default: '',
	placeholder: '2025-02-15',
	description: 'Reminder date (YYYY-MM-DD)',
},

// ----------------------------------
//         Project Upload Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['projectUpload'],
		},
	},
	options: [
		{
			name: 'Get',
			value: 'getProjectUpload',
			description: 'Get upload file details',
			action: 'Get upload',
		},
		{
			name: 'Get Many',
			value: 'getProjectUploads',
			description: 'List all project file uploads',
			action: 'Get uploads',
		},
	],
	default: 'getProjectUploads',
},

// ----------------------------------
//         Project Upload: Get
// ----------------------------------
{
	displayName: 'Upload ID',
	name: 'uploadId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['projectUpload'],
			operation: ['getProjectUpload'],
		},
	},
	default: '',
	description: 'Upload UUID',
},

// ----------------------------------
//         Project Upload: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['projectUpload'],
			operation: ['getProjectUploads'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['projectUpload'],
			operation: ['getProjectUploads'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['projectUpload'],
			operation: ['getProjectUploads'],
		},
	},
	default: 1,
	description: 'Page number (1-based)',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['projectUpload'],
			operation: ['getProjectUploads'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Quick Search',
	name: 'quickSearch',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['projectUpload'],
			operation: ['getProjectUploads'],
		},
	},
	default: '',
	description: 'Search fileName, description',
},
{
	displayName: 'Project ID',
	name: 'projectId',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['projectUpload'],
			operation: ['getProjectUploads'],
		},
	},
	default: '',
	description: 'Filter by project UUID',
},

// ----------------------------------
//         Project Document Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['projectDocument'],
		},
	},
	options: [
		{
			name: 'Get Many',
			value: 'getProjectDocuments',
			description: 'List documents for a project (estimates, specs, contracts)',
			action: 'Get documents',
		},
	],
	default: 'getProjectDocuments',
},

// ----------------------------------
//         Project Document: Get Many
// ----------------------------------
{
	displayName: 'Project ID',
	name: 'projectId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['projectDocument'],
			operation: ['getProjectDocuments'],
		},
	},
	default: '',
	description: 'Project UUID',
},
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['projectDocument'],
			operation: ['getProjectDocuments'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['projectDocument'],
			operation: ['getProjectDocuments'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['projectDocument'],
			operation: ['getProjectDocuments'],
		},
	},
	default: 1,
	description: 'Page number (1-based)',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['projectDocument'],
			operation: ['getProjectDocuments'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Quick Search',
	name: 'quickSearch',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['projectDocument'],
			operation: ['getProjectDocuments'],
		},
	},
	default: '',
	description: 'Search by title',
},
{
	displayName: 'Document Type',
	name: 'documentType',
	type: 'options',
	options: [
		{ name: 'All', value: '' },
		{ name: 'Estimate', value: 'Estimate' },
		{ name: 'Specification', value: 'Specification' },
		{ name: 'Custom Editor', value: 'CustomEditor' },
	],
	displayOptions: {
		show: {
			resource: ['projectDocument'],
			operation: ['getProjectDocuments'],
		},
	},
	default: '',
	description: 'Filter by document type',
},
{
	displayName: 'Document Status',
	name: 'documentStatus',
	type: 'options',
	options: [
		{ name: 'All', value: '' },
		{ name: 'Draft', value: 'Draft' },
		{ name: 'Waiting For Approval', value: 'WaitingForApproval' },
		{ name: 'Final', value: 'Final' },
		{ name: 'Accepted', value: 'Accepted' },
		{ name: 'Rejected', value: 'Rejected' },
		{ name: 'Parked', value: 'Parked' },
	],
	displayOptions: {
		show: {
			resource: ['projectDocument'],
			operation: ['getProjectDocuments'],
		},
	},
	default: '',
	description: 'Filter by document status',
},

// ----------------------------------
//         Sales Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['sales'],
		},
	},
	options: [
		{
			name: 'Get Estimates',
			value: 'getSalesEstimates',
			description: 'Get all sales estimates (project documents & express quotations)',
			action: 'Get sales estimates',
		},
		{
			name: 'Get Opportunities',
			value: 'getSalesOpportunities',
			description: 'Get all sales opportunities (potential projects)',
			action: 'Get sales opportunities',
		},
	],
	default: 'getSalesEstimates',
},

// ----------------------------------
//         Sales: Get Estimates
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesEstimates'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesEstimates'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesEstimates'],
		},
	},
	default: 1,
	description: 'Page number (1-based)',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesEstimates'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Quick Search',
	name: 'quickSearch',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesEstimates'],
		},
	},
	default: '',
	description: 'Search by title',
},
{
	displayName: 'Estimate Type',
	name: 'estimateType',
	type: 'options',
	options: [
		{ name: 'All', value: '' },
		{ name: 'Project Document', value: 'PROJECT_DOCUMENT' },
		{ name: 'Express Quotation', value: 'EXPRESS_QUOTATION' },
	],
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesEstimates'],
		},
	},
	default: '',
	description: 'Filter by estimate type',
},
{
	displayName: 'Estimate Status',
	name: 'estimateStatus',
	type: 'options',
	options: [
		{ name: 'All', value: '' },
		{ name: 'Draft', value: 'Draft' },
		{ name: 'Waiting For Approval', value: 'WaitingForApproval' },
		{ name: 'Final', value: 'Final' },
		{ name: 'Pending', value: 'Pending' },
		{ name: 'Accepted', value: 'Accepted' },
		{ name: 'Rejected', value: 'Rejected' },
		{ name: 'Parked', value: 'Parked' },
	],
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesEstimates'],
		},
	},
	default: '',
	description: 'Filter by estimate status',
},
{
	displayName: 'Organization ID',
	name: 'organizationId',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesEstimates'],
		},
	},
	default: '',
	description: 'Filter by organization UUID',
},
{
	displayName: 'Project ID',
	name: 'projectId',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesEstimates'],
		},
	},
	default: '',
	description: 'Filter by project UUID',
},
{
	displayName: 'Fields To Return',
	name: 'fieldsToReturn',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesEstimates'],
		},
	},
	default: '',
	placeholder: 'id,title,status,priceFixed',
	description: 'Comma-separated list of fields to return (optional, for performance)',
},

// ----------------------------------
//         Sales: Get Opportunities
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesOpportunities'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesOpportunities'],
			returnAll: [false],
		},
	},
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	default: 50,
	description: 'Max number of results to return',
},
{
	displayName: 'Page',
	name: 'page',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesOpportunities'],
		},
	},
	default: 1,
	description: 'Page number (1-based)',
},
{
	displayName: 'Page Size',
	name: 'pageSize',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesOpportunities'],
		},
	},
	default: 50,
	description: 'Items per page',
},
{
	displayName: 'Quick Search',
	name: 'quickSearch',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesOpportunities'],
		},
	},
	default: '',
	description: 'Search name, shortName, organization name',
},
{
	displayName: 'Organization ID',
	name: 'organizationId',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesOpportunities'],
		},
	},
	default: '',
	description: 'Filter by organization UUID',
},
{
	displayName: 'Phase',
	name: 'phaseId',
	type: 'options',
	typeOptions: {
		loadOptionsMethod: 'loadProjectPhases',
	},
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesOpportunities'],
		},
	},
	default: '',
	description: 'Filter by sales phase',
},
{
	displayName: 'Status',
	name: 'statusId',
	type: 'options',
	typeOptions: {
		loadOptionsMethod: 'loadProjectStatuses',
	},
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesOpportunities'],
		},
	},
	default: '',
	description: 'Filter by project status',
},
{
	displayName: 'Fields To Return',
	name: 'fieldsToReturn',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['sales'],
			operation: ['getSalesOpportunities'],
		},
	},
	default: '',
	placeholder: 'id,name,organizationId,phaseId',
	description: 'Comma-separated list of fields to return (optional, for performance)',
},

// ----------------------------------
//         Task Operations
// ----------------------------------
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['task'],
					},
				},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new task',
				action: 'Create a task',
			},
			{
				name: 'Create Many',
				value: 'createMany',
				description: 'Create multiple tasks at once',
				action: 'Create many tasks',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a task',
				action: 'Delete a task',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a task by ID',
				action: 'Get a task',
			},
			{
				name: 'Get Custom Fields',
				value: 'getCustomFields',
				description: 'Get all custom fields configured for tasks',
				action: 'Get task custom fields',
			},
			{
				name: 'Get Many',
				value: 'getMany',
				description: 'Get multiple tasks',
				action: 'Get many tasks',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a task',
				action: 'Update a task',
			},
			{
				name: 'Update Many',
				value: 'updateMany',
				description: 'Update multiple tasks at once',
				action: 'Update many tasks',
			},
	],
	default: 'create',
},

		// ----------------------------------
		//         Task Comment Operations
		// ----------------------------------
		{
			displayName: 'Operation',
			name: 'operation',
			type: 'options',
			noDataExpression: true,
			displayOptions: {
				show: {
					resource: ['taskComment'],
				},
			},
	options: [
		{
			name: 'Create',
			value: 'create',
			description: 'Add a comment to a task (can also update status, assignee, and log time)',
			action: 'Add comment to task',
		},
		{
			name: 'Delete',
			value: 'delete',
			description: 'Delete a comment from a task',
			action: 'Delete task comment',
		},
		{
			name: 'Get Many',
			value: 'getMany',
			description: 'Get all comments from a task',
			action: 'Get task comments',
		},
		{
			name: 'Update',
			value: 'update',
			description: 'Update a comment on a task',
			action: 'Update task comment',
		},
	],
	default: 'create',
},

	// ----------------------------------
	//         Task Subtask Operations
	// ----------------------------------
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['taskSubtask'],
			},
		},
		options: [
			{
				name: 'Add',
				value: 'add',
				description: 'Add an existing task as a subtask',
				action: 'Add subtask to task',
			},
			{
				name: 'Remove',
				value: 'remove',
				description: 'Remove a subtask from a task (subtask becomes standalone)',
				action: 'Remove subtask from task',
			},
	],
	default: 'add',
},

// ----------------------------------
//         Task Stack Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['taskStack'],
		},
	},
	options: [
		{
			name: 'Get',
			value: 'get',
			description: 'Get personal weekly task view (Kanban board) for a user',
			action: 'Get stack for a user',
		},
	],
	default: 'get',
},

// ----------------------------------
//         Task Pipeline Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['taskPipeline'],
		},
	},
	options: [
		{
			name: 'Get',
			value: 'get',
			description: 'Get weekly planning view for team members',
			action: 'Get pipeline data',
		},
		{
			name: 'Toggle Status',
			value: 'toggleStatus',
			description: 'Activate or deactivate a pipeline week',
			action: 'Toggle pipeline week status',
		},
	],
	default: 'get',
},

// ----------------------------------
//         Task Pipeline Item Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['taskPipelineItem'],
		},
	},
	options: [
		{
			name: 'Create',
			value: 'create',
			description: 'Schedule a task in the pipeline for a team member',
			action: 'Plan a task',
		},
		{
			name: 'Delete',
			value: 'delete',
			description: 'Remove task from pipeline (task itself is not deleted)',
			action: 'Remove a planned task',
		},
		{
			name: 'Update',
			value: 'update',
			description: 'Modify scheduling of a planned task',
			action: 'Update a planned task',
		},
	],
	default: 'create',
},

// ----------------------------------
//         Task Product Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['taskProduct'],
		},
	},
	options: [
		{
			name: 'Import Product',
			value: 'importProduct',
			description: 'Add a product from the catalog to a task',
			action: 'Import product to task',
		},
	],
	default: 'importProduct',
},

// ----------------------------------
//         Team Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['team'],
		},
	},
	options: [
		{
			name: 'Create',
			value: 'create',
			description: 'Create a new team with members',
			action: 'Create a team',
		},
		{
			name: 'Delete',
			value: 'delete',
			description: 'Soft delete a team',
			action: 'Delete a team',
		},
		{
			name: 'Get',
			value: 'get',
			description: 'Get details of a specific team',
			action: 'Get a team',
		},
		{
			name: 'Get Many',
			value: 'getMany',
			description: 'Get all teams in the workspace',
			action: 'Get many teams',
		},
	],
	default: 'getMany',
},

// ----------------------------------
//         Timetable Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['timetable'],
		},
	},
	options: [
		{
			name: 'Get',
			value: 'get',
			description: 'Get time table data for employees over a date range',
			action: 'Get timetable data',
		},
	],
	default: 'get',
},

// ----------------------------------
//         Time Booking Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['timeBooking'],
		},
	},
	options: [
		{
			name: 'Create',
			value: 'create',
			description: 'Create a new time booking entry',
			action: 'Create a time booking',
		},
		{
			name: 'Delete',
			value: 'delete',
			description: 'Soft delete a time booking entry',
			action: 'Delete a time booking',
		},
		{
			name: 'Get Many',
			value: 'getMany',
			description: 'Get a list of time booking entries',
			action: 'Get many time bookings',
		},
		{
			name: 'Update',
			value: 'update',
			description: 'Update an existing time booking entry',
			action: 'Update a time booking',
		},
	],
	default: 'getMany',
},

// ----------------------------------
//         Vacation Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['vacation'],
		},
	},
	options: [
		{
			name: 'Approve',
			value: 'approve',
			description: 'Approve a pending vacation request',
			action: 'Approve a vacation request',
		},
		{
			name: 'Decline',
			value: 'decline',
			description: 'Decline a pending request or cancel an approved vacation',
			action: 'Decline or cancel a vacation',
		},
		{
			name: 'Get History',
			value: 'getHistory',
			description: 'Get past vacation requests with filtering and pagination',
			action: 'Get vacation history',
		},
		{
			name: 'Get Pending',
			value: 'getPending',
			description: 'Get vacation requests awaiting approval',
			action: 'Get pending vacation requests',
		},
		{
			name: 'Get Upcoming',
			value: 'getUpcoming',
			description: 'Get approved vacations that have not yet ended',
			action: 'Get upcoming approved vacations',
		},
	],
	default: 'getPending',
},

// ----------------------------------
//         Workspace Operations
// ----------------------------------
{
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			resource: ['workspace'],
		},
	},
	options: [
		{
			name: 'Get Details',
			value: 'getDetails',
			description: 'Get comprehensive workspace information including branding and configuration',
			action: 'Get workspace details',
		},
		{
			name: 'List Manual Position Categories',
			value: 'listManualPositionCategories',
			description: 'Get all manual position categories for organizing invoice line items',
			action: 'List manual position categories',
		},
		{
			name: 'List Products',
			value: 'listProducts',
			description: 'Get all products from the workspace catalog',
			action: 'List catalog products',
		},
		{
			name: 'List Users',
			value: 'listUsers',
			description: 'Get all users in the workspace',
			action: 'List all workspace users',
		},
		{
			name: 'Quick Search',
			value: 'quickSearch',
			description: 'Search across tasks, projects, employees, organizations, and more',
			action: 'Quick search across workspace',
		},
		{
			name: 'Upload File',
			value: 'uploadFile',
			description: 'Upload a file (logo, avatar, document) to the workspace',
			action: 'Upload file to workspace',
		},
	],
	default: 'getDetails',
},

// ----------------------------------
//         Task: Create
// ----------------------------------
			{
				displayName: 'Title',
				name: 'title',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['task'],
						operation: ['create'],
					},
				},
				default: '',
				description: 'Task title or name',
			},
			{
				displayName: 'Project',
				name: 'projectId',
				type: 'options',
				required: true,
				displayOptions: {
					show: {
						resource: ['task'],
						operation: ['create'],
					},
				},
				typeOptions: {
					loadOptionsMethod: 'loadProjects',
				},
				default: '',
				description: 'The project this task belongs to',
			},
		{
			displayName: 'Type',
			name: 'typeId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadProjectTaskTypes',
				loadOptionsDependsOn: ['projectId'],
			},
			required: true,
			displayOptions: {
				show: {
					resource: ['task'],
					operation: ['create'],
				},
			},
			default: '',
			description: 'Task type (shows only types enabled for selected project)',
		},
		{
			displayName: 'Status',
			name: 'statusId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadTypeStatuses',
				loadOptionsDependsOn: ['typeId'],
			},
			required: true,
			displayOptions: {
				show: {
					resource: ['task'],
					operation: ['create'],
				},
			},
			default: '',
			description: 'Task status (shows only statuses allowed for selected type)',
		},
			{
				displayName: 'Priority',
				name: 'priority',
				type: 'options',
				required: true,
				displayOptions: {
					show: {
						resource: ['task'],
						operation: ['create'],
					},
				},
				options: [
					{
						name: 'Low',
						value: 'Low',
					},
					{
						name: 'Normal',
						value: 'Normal',
					},
					{
						name: 'High',
						value: 'High',
					},
				],
				default: 'Normal',
				description: 'Task priority level',
			},
			{
				displayName: 'Description',
				name: 'description',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['task'],
						operation: ['create'],
					},
				},
				typeOptions: {
					rows: 5,
				},
				default: '',
				description: 'Detailed task description (supports HTML or Markdown)',
			},
			{
				displayName: 'Summary',
				name: 'summary',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['task'],
						operation: ['create'],
					},
				},
				default: '',
				description: 'Brief summary or short description of the task',
			},
			{
				displayName: 'Estimated Time (Hours)',
				name: 'estimatedTime',
				type: 'number',
				required: true,
				displayOptions: {
					show: {
						resource: ['task'],
						operation: ['create'],
					},
				},
				default: 0,
				description: 'Estimated time to complete the task in hours',
			},
		{
			displayName: 'Guest Access',
			name: 'guestAccess',
			type: 'boolean',
			required: true,
			displayOptions: {
				show: {
					resource: ['task'],
					operation: ['create'],
				},
			},
			default: false,
			description: 'Whether organization members (guest users) can access this task',
		},
		{
			displayName: 'Assigned To',
			name: 'assignedToId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadProjectUsers',
				loadOptionsDependsOn: ['projectId'],
			},
			required: false,
			displayOptions: {
				show: {
					resource: ['task'],
					operation: ['create'],
				},
			},
			default: '',
			description: 'User to assign this task to (shows only users from selected project teams)',
		},
		{
			displayName: 'Additional Fields',
			name: 'additionalFields',
			type: 'collection',
			placeholder: 'Add Field',
			default: {},
			displayOptions: {
				show: {
					resource: ['task'],
					operation: ['create'],
				},
			},
			options: [
				{
					displayName: 'Accountable',
					name: 'accountableId',
					type: 'options',
					typeOptions: {
						loadOptionsMethod: 'loadProjectUsers',
						loadOptionsDependsOn: ['projectId'],
					},
					default: '',
					description: 'User accountable for this task (shows only users from selected project teams)',
				},
					{
						displayName: 'Deadline',
						name: 'deadline',
						type: 'dateTime',
						default: '',
						description: 'Task deadline or due date (ISO 8601 format)',
					},
					{
						displayName: 'Icon',
						name: 'icon',
						type: 'string',
						default: '',
						description: 'Task icon identifier (e.g. :rocket:, :bug:)',
						placeholder: ':rocket:',
					},
					{
						displayName: 'Is Change Request',
						name: 'isChangeRequest',
						type: 'boolean',
						default: false,
						description: 'Whether this task is a change request',
					},
				],
			},

			// ----------------------------------
			//         Task: Get
			// ----------------------------------
			{
				displayName: 'Task ID',
				name: 'taskId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['task'],
						operation: ['get'],
					},
				},
				default: '',
				description: 'Task UUID or numeric shortNumber (e.g., 123 or #123)',
		},

		// ----------------------------------
		//         Task: Delete
		// ----------------------------------
		{
			displayName: 'Task ID',
			name: 'taskId',
			type: 'string',
			required: true,
			displayOptions: {
				show: {
					resource: ['task'],
					operation: ['delete'],
				},
			},
			default: '',
			description: 'Task UUID or short number (e.g., "123" or "#123")',
		},

	// ----------------------------------
	//         Task: Get Many
	// ----------------------------------
		{
			displayName: 'Project',
			name: 'projectId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadProjects',
			},
			required: true,
			displayOptions: {
				show: {
					resource: ['task'],
					operation: ['getMany'],
				},
			},
			default: '',
			description: 'Project to get tasks from (required)',
		},
		{
			displayName: 'Return All',
			name: 'returnAll',
			type: 'boolean',
			displayOptions: {
				show: {
					resource: ['task'],
					operation: ['getMany'],
				},
			},
			default: false,
			description: 'Whether to return all results or only up to a given limit',
		},
		{
			displayName: 'Limit',
			name: 'limit',
			type: 'number',
			displayOptions: {
				show: {
					resource: ['task'],
					operation: ['getMany'],
					returnAll: [false],
				},
			},
			typeOptions: {
				minValue: 1,
				maxValue: 500,
			},
			default: 50,
			description: 'Max number of results to return',
		},

		// ----------------------------------
		//         Task: Update
		// ----------------------------------
		{
			displayName: 'Task ID',
			name: 'taskId',
			type: 'string',
			required: true,
			displayOptions: {
				show: {
					resource: ['task'],
					operation: ['update'],
				},
			},
			default: '',
			description: 'ID of the task to update',
		},
		{
			displayName: 'Project',
			name: 'projectId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadProjects',
			},
			required: true,
			displayOptions: {
				show: {
					resource: ['task'],
					operation: ['update'],
				},
			},
			default: '',
			description: 'Project of the task (needed for user dropdowns)',
		},
		{
			displayName: 'Update Fields',
			name: 'updateFields',
			type: 'collection',
			placeholder: 'Add Field',
			default: {},
			displayOptions: {
				show: {
					resource: ['task'],
					operation: ['update'],
				},
			},
			options: [
				{
					displayName: 'Title',
					name: 'title',
					type: 'string',
					default: '',
					description: 'New title for the task',
				},
			{
				displayName: 'Type',
				name: 'typeId',
				type: 'options',
				typeOptions: {
					loadOptionsMethod: 'loadProjectTaskTypes',
					loadOptionsDependsOn: ['projectId'],
				},
				default: '',
				description: 'Task type (shows only types enabled for selected project)',
			},
				{
					displayName: 'Status',
					name: 'statusId',
					type: 'options',
					typeOptions: {
						loadOptionsMethod: 'loadTaskStatuses',
					},
					default: '',
					description: 'Task status',
				},
				{
					displayName: 'Priority',
					name: 'priority',
					type: 'options',
					options: [
						{
							name: 'Low',
							value: 'Low',
						},
						{
							name: 'Normal',
							value: 'Normal',
						},
						{
							name: 'High',
							value: 'High',
						},
						{
							name: 'Critical',
							value: 'Critical',
						},
					],
					default: 'Normal',
					description: 'Task priority',
				},
				{
					displayName: 'Description',
					name: 'description',
					type: 'string',
					typeOptions: {
						rows: 4,
					},
					default: '',
					description: 'Task description (HTML supported)',
				},
				{
					displayName: 'Summary',
					name: 'summary',
					type: 'string',
					default: '',
					description: 'Short summary of the task',
				},
				{
					displayName: 'Estimated Time (Hours)',
					name: 'estimatedTime',
					type: 'number',
					default: 1,
					description: 'Estimated time in hours',
				},
				{
					displayName: 'Guest Access',
					name: 'guestAccess',
					type: 'boolean',
					default: false,
					description: 'Whether guests can access this task',
				},
				{
					displayName: 'Assigned To',
					name: 'assignedToId',
					type: 'options',
					typeOptions: {
						loadOptionsMethod: 'loadProjectUsers',
						loadOptionsDependsOn: ['projectId'],
					},
					default: '',
					description: 'User to assign this task to',
				},
				{
					displayName: 'Accountable',
					name: 'accountableId',
					type: 'options',
					typeOptions: {
						loadOptionsMethod: 'loadProjectUsers',
						loadOptionsDependsOn: ['projectId'],
					},
					default: '',
			description: 'User accountable for this task',
		},
	],
},

// ----------------------------------
//         Task: Create Many (Bulk)
// ----------------------------------
{
	displayName: 'Tasks (JSON Array)',
	name: 'tasksJson',
	type: 'json',
	required: true,
	displayOptions: {
		show: {
			resource: ['task'],
			operation: ['createMany'],
		},
	},
	default: '[]',
	description: 'JSON array of task objects to create. Each task must have: title, projectId, typeId, statusId, priority, description, summary, estimatedTime, guestAccess',
	placeholder: '[{"title": "Task 1", "projectId": "uuid", ...}]',
},

// ----------------------------------
//         Task: Update Many (Bulk)
// ----------------------------------
{
	displayName: 'Tasks (JSON Array)',
	name: 'tasksJson',
	type: 'json',
	required: true,
	displayOptions: {
		show: {
			resource: ['task'],
			operation: ['updateMany'],
		},
	},
	default: '[]',
	description: 'JSON array of task update objects. Each must have: identifier (task ID) and fields to update',
	placeholder: '[{"identifier": "123", "title": "Updated", ...}]',
},

// ----------------------------------
//         Task Comment: Create
// ----------------------------------
	{
		displayName: 'Task ID',
		name: 'taskIdentifier',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['taskComment'],
				operation: ['create'],
			},
		},
		default: '',
		description: 'Task UUID or short number (e.g., "123" or "#123")',
	},
	{
		displayName: 'Comment',
		name: 'comment',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		required: true,
		displayOptions: {
			show: {
				resource: ['taskComment'],
				operation: ['create'],
			},
		},
		default: '',
		description: 'Comment body in HTML or Markdown format. Supports @mentions.',
	},
	{
		displayName: 'Project',
		name: 'projectId',
		type: 'options',
		typeOptions: {
			loadOptionsMethod: 'loadProjects',
		},
		required: false,
		displayOptions: {
			show: {
				resource: ['taskComment'],
				operation: ['create'],
			},
		},
		default: '',
		description: 'Project of the task (needed for status and user dropdowns)',
	},
	{
		displayName: 'Change Status',
		name: 'statusId',
		type: 'options',
		typeOptions: {
			loadOptionsMethod: 'loadTaskStatuses',
		},
		required: false,
		displayOptions: {
			show: {
				resource: ['taskComment'],
				operation: ['create'],
			},
		},
		default: '',
		description: 'Update the task status when adding this comment',
	},
	{
		displayName: 'Additional Options',
		name: 'additionalOptions',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: {
			show: {
				resource: ['taskComment'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Change Assigned To',
				name: 'assignedToId',
				type: 'options',
				typeOptions: {
					loadOptionsMethod: 'loadProjectUsers',
					loadOptionsDependsOn: ['projectId'],
				},
				default: '',
				description: 'Update the task assignee when adding this comment',
			},
			{
				displayName: 'Guest Access',
				name: 'guestAccess',
				type: 'boolean',
				default: false,
				description: 'Whether this comment is visible to guest users (organization members)',
			},
			{
				displayName: 'Log Time - Hours',
				name: 'timeBookingHours',
				type: 'number',
				default: 0,
				description: 'Log working hours when adding this comment',
			},
			{
				displayName: 'Log Time - Activity',
				name: 'timeBookingActivityId',
				type: 'options',
				typeOptions: {
					loadOptionsMethod: 'loadActivities',
				},
				default: '',
				description: 'Activity type for time logging',
			},
			{
				displayName: 'Send Email To',
				name: 'sendHelpdeskTo',
				type: 'string',
				default: '',
				description: 'Comma-separated email addresses to send comment as email (helpdesk feature)',
			},
		],
	},

	// ----------------------------------
	//         Task Comment: Update
	// ----------------------------------
	{
		displayName: 'Task ID',
		name: 'taskId',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['taskComment'],
				operation: ['update'],
			},
		},
		default: '',
		description: 'Task UUID or short number',
	},
	{
		displayName: 'Comment ID',
		name: 'commentId',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['taskComment'],
				operation: ['update'],
			},
		},
		default: '',
		description: 'Comment UUID to update',
	},
	{
		displayName: 'Comment',
		name: 'comment',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		required: true,
		displayOptions: {
			show: {
				resource: ['taskComment'],
				operation: ['update'],
			},
		},
		default: '',
		description: 'Updated comment body (HTML or Markdown)',
	},

	// ----------------------------------
	//         Task Comment: Delete
	// ----------------------------------
	{
		displayName: 'Task ID',
		name: 'taskId',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['taskComment'],
				operation: ['delete'],
			},
		},
		default: '',
		description: 'Task UUID or short number',
	},
	{
		displayName: 'Comment ID',
		name: 'commentId',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['taskComment'],
				operation: ['delete'],
			},
		},
		default: '',
	description: 'Comment UUID to delete',
},

// ----------------------------------
//         Task Comment: Get Many
// ----------------------------------
{
	displayName: 'Task ID',
	name: 'taskId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskComment'],
			operation: ['getMany'],
		},
	},
	default: '',
	description: 'Task UUID or short number',
},

// ----------------------------------
//         Task Subtask: Add
// ----------------------------------
	{
		displayName: 'Parent Task ID',
		name: 'parentTaskId',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['taskSubtask'],
				operation: ['add'],
			},
		},
		default: '',
		description: 'Parent task UUID or short number',
	},
	{
		displayName: 'Subtask ID',
		name: 'subtaskId',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['taskSubtask'],
				operation: ['add'],
			},
		},
		default: '',
		description: 'UUID of the existing task to add as subtask',
	},

	// ----------------------------------
	//         Task Subtask: Remove
	// ----------------------------------
	{
		displayName: 'Parent Task ID',
		name: 'parentTaskId',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['taskSubtask'],
				operation: ['remove'],
			},
		},
		default: '',
		description: 'Parent task UUID or short number',
	},
	{
		displayName: 'Subtask ID',
		name: 'subtaskId',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['taskSubtask'],
				operation: ['remove'],
			},
		},
	default: '',
	description: 'UUID of the subtask to remove from parent',
},

// ----------------------------------
//         Task Stack: Get
// ----------------------------------
{
	displayName: 'User ID',
	name: 'userId',
	type: 'options',
	typeOptions: {
		loadOptionsMethod: 'loadEmployees',
	},
	required: true,
	displayOptions: {
		show: {
			resource: ['taskStack'],
			operation: ['get'],
		},
	},
	default: '',
	description: 'User whose stack to retrieve',
},
{
	displayName: 'Date',
	name: 'today',
	type: 'dateTime',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskStack'],
			operation: ['get'],
		},
	},
	default: '',
	description: 'Date for pipeline calculations (YYYY-MM-DD). Determines which tasks are in the current week.',
},

// ----------------------------------
//         Task Pipeline: Get
// ----------------------------------
{
	displayName: 'Date Start',
	name: 'dateStart',
	type: 'dateTime',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskPipeline'],
			operation: ['get'],
		},
	},
	default: '',
	description: 'Start date of the pipeline period (YYYY-MM-DD)',
},
{
	displayName: 'Date End',
	name: 'dateEnd',
	type: 'dateTime',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskPipeline'],
			operation: ['get'],
		},
	},
	default: '',
	description: 'End date of the pipeline period (YYYY-MM-DD)',
},
{
	displayName: 'Users Filter',
	name: 'usersFilter',
	type: 'options',
	options: [
		{ name: 'All Users', value: 'all' },
		{ name: 'Only Me', value: 'me' },
		{ name: 'Specific Team', value: 'team' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['taskPipeline'],
			operation: ['get'],
		},
	},
	default: 'me',
	description: 'Which users to include in the pipeline view',
},
{
	displayName: 'Team ID',
	name: 'teamId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskPipeline'],
			operation: ['get'],
			usersFilter: ['team'],
		},
	},
	default: '',
	description: 'Team UUID to filter by',
},
{
	displayName: 'Include Reality Data',
	name: 'withReality',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['taskPipeline'],
			operation: ['get'],
		},
	},
	default: false,
	description: 'Include actual time logs alongside planned tasks (requires Tasks.seeLoggedTime permission)',
},

// ----------------------------------
//         Task Pipeline: Toggle Status
// ----------------------------------
{
	displayName: 'Week Start',
	name: 'dateStart',
	type: 'dateTime',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskPipeline'],
			operation: ['toggleStatus'],
		},
	},
	default: '',
	description: 'Start date of the pipeline week (YYYY-MM-DD)',
},
{
	displayName: 'Week End',
	name: 'dateEnd',
	type: 'dateTime',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskPipeline'],
			operation: ['toggleStatus'],
		},
	},
	default: '',
	description: 'End date of the pipeline week (YYYY-MM-DD)',
},

// ----------------------------------
//         Task Pipeline Item: Create
// ----------------------------------
{
	displayName: 'Task ID',
	name: 'taskId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskPipelineItem'],
			operation: ['create'],
		},
	},
	default: '',
	description: 'UUID of the task to plan',
},
{
	displayName: 'User ID',
	name: 'userId',
	type: 'options',
	typeOptions: {
		loadOptionsMethod: 'loadEmployees',
	},
	required: true,
	displayOptions: {
		show: {
			resource: ['taskPipelineItem'],
			operation: ['create'],
		},
	},
	default: '',
	description: 'User to assign this task to',
},
{
	displayName: 'Date',
	name: 'date',
	type: 'dateTime',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskPipelineItem'],
			operation: ['create'],
		},
	},
	default: '',
	description: 'Date for the pipeline item (only date part is used)',
},
{
	displayName: 'Start Time (Minutes from Work Day Start)',
	name: 'timeStart',
	type: 'number',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskPipelineItem'],
			operation: ['create'],
		},
	},
	default: 0,
	description: 'Start time in MINUTES from work day start. Must be in 15-minute increments (0, 15, 30...). Example: 0 = work day start (e.g., 09:00), 60 = 1 hour later (10:00), 240 = 4 hours (13:00).',
},
{
	displayName: 'End Time (Minutes from Work Day Start)',
	name: 'timeEnd',
	type: 'number',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskPipelineItem'],
			operation: ['create'],
		},
	},
	default: 240,
	description: 'End time in MINUTES from work day start. Must be in 15-minute increments and greater than start time. Example: 240 = 4 hours from start (13:00), 480 = 8 hours (17:00 = end of day).',
},

// ----------------------------------
//         Task Pipeline Item: Update
// ----------------------------------
{
	displayName: 'Pipeline Item ID',
	name: 'itemId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskPipelineItem'],
			operation: ['update'],
		},
	},
	default: '',
	description: 'UUID of the pipeline item to update',
},
{
	displayName: 'Update Fields',
	name: 'updateFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['taskPipelineItem'],
			operation: ['update'],
		},
	},
	options: [
		{
			displayName: 'Task ID',
			name: 'taskId',
			type: 'string',
			default: '',
			description: 'Change to a different task',
		},
		{
			displayName: 'User ID',
			name: 'userId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadEmployees',
			},
			default: '',
			description: 'Reassign to a different user',
		},
		{
			displayName: 'Date',
			name: 'date',
			type: 'dateTime',
			default: '',
			description: 'Move to a different date',
		},
		{
			displayName: 'Start Time (Minutes)',
			name: 'timeStart',
			type: 'number',
			default: 0,
			description: 'Start time in minutes from work day start (15-min increments)',
		},
		{
			displayName: 'End Time (Minutes)',
			name: 'timeEnd',
			type: 'number',
			default: 240,
			description: 'End time in minutes from work day start (15-min increments)',
		},
	],
},

// ----------------------------------
//         Task Pipeline Item: Delete
// ----------------------------------
{
	displayName: 'Pipeline Item ID',
	name: 'itemId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskPipelineItem'],
			operation: ['delete'],
		},
	},
	default: '',
	description: 'UUID of the pipeline item to remove',
},

// ----------------------------------
//         Task Product: Import Product
// ----------------------------------
{
	displayName: 'Task ID',
	name: 'taskId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskProduct'],
			operation: ['importProduct'],
		},
	},
	default: '',
	description: 'Task UUID or short number to add the product to',
},
{
	displayName: 'Product ID',
	name: 'productId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskProduct'],
			operation: ['importProduct'],
		},
	},
	default: '',
	description: 'Product UUID from catalog to import',
},
{
	displayName: 'Quantity',
	name: 'quantity',
	type: 'number',
	required: true,
	displayOptions: {
		show: {
			resource: ['taskProduct'],
			operation: ['importProduct'],
		},
	},
	default: 1,
	description: 'Number of units (minimum 1)',
},
{
	displayName: 'Additional Options',
	name: 'additionalOptions',
	type: 'collection',
	placeholder: 'Add Option',
	default: {},
	displayOptions: {
		show: {
			resource: ['taskProduct'],
			operation: ['importProduct'],
		},
	},
	options: [
		{
			displayName: 'Active Variant ID',
			name: 'activeVariantId',
			type: 'string',
			default: '',
			description: 'UUID of the variant to activate (if product has multiple variants)',
		},
		{
			displayName: 'Activation Type',
			name: 'activeFromType',
			type: 'options',
			options: [
				{ name: 'Immediately', value: 'Immediately' },
				{ name: 'With Project Billing', value: 'ProjectBilling' },
				{ name: 'Fixed Date', value: 'FixedDate' },
			],
			default: 'Immediately',
			description: 'When the product should be activated',
		},
		{
			displayName: 'Fixed Activation Date',
			name: 'activeFromFixedDate',
			type: 'dateTime',
			default: '',
		description: 'Start date when activation type is Fixed Date (YYYY-MM-DD)',
	},
],
},

// ----------------------------------
//         Team: Create
// ----------------------------------
{
	displayName: 'Name',
	name: 'name',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['team'],
			operation: ['create'],
		},
	},
	default: '',
	description: 'Display name for the team (e.g., "Development Team", "Marketing")',
},
{
	displayName: 'Icon',
	name: 'icon',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['team'],
			operation: ['create'],
		},
	},
	default: '👥',
	description: 'Emoji icon for visual identification (e.g., "💻", "🎨", "📊")',
},
{
	displayName: 'Team Members',
	name: 'users',
	type: 'multiOptions',
	typeOptions: {
		loadOptionsMethod: 'loadEmployees',
	},
	required: true,
	displayOptions: {
		show: {
			resource: ['team'],
			operation: ['create'],
		},
	},
	default: [],
	description: 'Users to add as team members (at least one required)',
},

// ----------------------------------
//         Team: Get
// ----------------------------------
{
	displayName: 'Team ID',
	name: 'teamId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['team'],
			operation: ['get'],
		},
	},
	default: '',
	description: 'Team UUID to retrieve',
},

// ----------------------------------
//         Team: Delete
// ----------------------------------
{
	displayName: 'Team ID',
	name: 'teamId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['team'],
			operation: ['delete'],
		},
	},
	default: '',
	description: 'Team UUID to delete',
},

// ----------------------------------
//         Timetable: Get
// ----------------------------------
{
	displayName: 'Date Start',
	name: 'dateStart',
	type: 'dateTime',
	required: true,
	displayOptions: {
		show: {
			resource: ['timetable'],
			operation: ['get'],
		},
	},
	default: '',
	description: 'Start date of the time table range (YYYY-MM-DD)',
},
{
	displayName: 'Date End',
	name: 'dateEnd',
	type: 'dateTime',
	required: true,
	displayOptions: {
		show: {
			resource: ['timetable'],
			operation: ['get'],
		},
	},
	default: '',
	description: 'End date of the time table range (YYYY-MM-DD)',
},
{
	displayName: 'Users Filter',
	name: 'usersFilter',
	type: 'options',
	options: [
		{ name: 'All Users', value: 'all' },
		{ name: 'Only Me', value: 'me' },
		{ name: 'Specific Team', value: 'team' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['timetable'],
			operation: ['get'],
		},
	},
	default: 'me',
	description: 'Which users to include',
},
{
	displayName: 'Team ID',
	name: 'teamId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['timetable'],
			operation: ['get'],
			usersFilter: ['team'],
		},
	},
	default: '',
	description: 'Team UUID to filter by',
},

// ----------------------------------
//         Time Booking: Get Many
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['timeBooking'],
			operation: ['getMany'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['timeBooking'],
			operation: ['getMany'],
			returnAll: [false],
		},
	},
	default: 50,
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	description: 'Max number of results to return',
},
{
	displayName: 'Filters',
	name: 'filters',
	type: 'collection',
	placeholder: 'Add Filter',
	default: {},
	displayOptions: {
		show: {
			resource: ['timeBooking'],
			operation: ['getMany'],
		},
	},
	options: [
		{
			displayName: 'Quick Search',
			name: 'quickSearch',
			type: 'string',
			default: '',
			description: 'Search in comments',
		},
		{
			displayName: 'Date From',
			name: 'dateFrom',
			type: 'dateTime',
			default: '',
			description: 'Filter by date (from)',
		},
		{
			displayName: 'Date To',
			name: 'dateTo',
			type: 'dateTime',
			default: '',
			description: 'Filter by date (to)',
		},
		{
			displayName: 'Project ID',
			name: 'projectId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadProjects',
			},
			default: '',
			description: 'Filter by project',
		},
		{
			displayName: 'User ID',
			name: 'userId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadEmployees',
			},
			default: '',
			description: 'Filter by user',
		},
	],
},

// ----------------------------------
//         Time Booking: Create
// ----------------------------------
{
	displayName: 'Booking Type',
	name: 'type',
	type: 'options',
	options: [
		{ name: 'Task', value: 'task' },
		{ name: 'Project', value: 'project' },
	],
	required: true,
	displayOptions: {
		show: {
			resource: ['timeBooking'],
			operation: ['create'],
		},
	},
	default: 'task',
	description: 'Whether to log time to a task or directly to a project',
},
{
	displayName: 'Task ID',
	name: 'taskId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['timeBooking'],
			operation: ['create'],
			type: ['task'],
		},
	},
	default: '',
	description: 'UUID of the task to log time to',
},
{
	displayName: 'Project ID',
	name: 'projectId',
	type: 'options',
	typeOptions: {
		loadOptionsMethod: 'loadProjects',
	},
	required: true,
	displayOptions: {
		show: {
			resource: ['timeBooking'],
			operation: ['create'],
			type: ['project'],
		},
	},
	default: '',
	description: 'Project to log time to',
},
{
	displayName: 'Activity',
	name: 'activityId',
	type: 'options',
	typeOptions: {
		loadOptionsMethod: 'loadActivities',
	},
	required: true,
	displayOptions: {
		show: {
			resource: ['timeBooking'],
			operation: ['create'],
		},
	},
	default: '',
	description: 'Type of work performed (e.g., Development, Design)',
},
{
	displayName: 'Hours',
	name: 'hours',
	type: 'number',
	required: true,
	displayOptions: {
		show: {
			resource: ['timeBooking'],
			operation: ['create'],
		},
	},
	default: 1,
	description: 'Number of hours (decimal, e.g., 2.5 for 2h 30min)',
},
{
	displayName: 'Date',
	name: 'date',
	type: 'dateTime',
	required: true,
	displayOptions: {
		show: {
			resource: ['timeBooking'],
			operation: ['create'],
		},
	},
	default: '',
	description: 'Date when the work was performed (YYYY-MM-DD)',
},
{
	displayName: 'Comment',
	name: 'comment',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['timeBooking'],
			operation: ['create'],
		},
	},
	default: '',
	description: 'Optional notes about the work performed',
},

// ----------------------------------
//         Time Booking: Update
// ----------------------------------
{
	displayName: 'Time Booking ID',
	name: 'timeBookingId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['timeBooking'],
			operation: ['update'],
		},
	},
	default: '',
	description: 'UUID of the time booking to update',
},
{
	displayName: 'Update Fields',
	name: 'updateFields',
	type: 'collection',
	placeholder: 'Add Field',
	default: {},
	displayOptions: {
		show: {
			resource: ['timeBooking'],
			operation: ['update'],
		},
	},
	options: [
		{
			displayName: 'Booking Type',
			name: 'type',
			type: 'options',
			options: [
				{ name: 'Task', value: 'task' },
				{ name: 'Project', value: 'project' },
			],
			default: 'task',
			description: 'Change booking type',
		},
		{
			displayName: 'Task ID',
			name: 'taskId',
			type: 'string',
			default: '',
			description: 'Move to a different task (requires type=task)',
		},
		{
			displayName: 'Project ID',
			name: 'projectId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadProjects',
			},
			default: '',
			description: 'Move to a different project (requires type=project)',
		},
		{
			displayName: 'Activity',
			name: 'activityId',
			type: 'options',
			typeOptions: {
				loadOptionsMethod: 'loadActivities',
			},
			default: '',
			description: 'Change activity type',
		},
		{
			displayName: 'Hours',
			name: 'hours',
			type: 'number',
			default: 1,
			description: 'Adjust logged hours',
		},
		{
			displayName: 'Date',
			name: 'date',
			type: 'dateTime',
			default: '',
			description: 'Change the date',
		},
		{
			displayName: 'Comment',
			name: 'comment',
			type: 'string',
			default: '',
			description: 'Update comment',
		},
	],
},

// ----------------------------------
//         Time Booking: Delete
// ----------------------------------
{
	displayName: 'Time Booking ID',
	name: 'timeBookingId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['timeBooking'],
			operation: ['delete'],
		},
	},
	default: '',
	description: 'UUID of the time booking to delete',
},

// ----------------------------------
//         Vacation: Get Pending
// ----------------------------------
{
	displayName: 'Team ID',
	name: 'teamId',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['vacation'],
			operation: ['getPending'],
		},
	},
	default: '',
	description: 'Optional: Filter by specific team UUID',
},

// ----------------------------------
//         Vacation: Get Upcoming
// ----------------------------------
{
	displayName: 'Team ID',
	name: 'teamId',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['vacation'],
			operation: ['getUpcoming'],
		},
	},
	default: '',
	description: 'Optional: Filter by specific team UUID',
},

// ----------------------------------
//         Vacation: Approve
// ----------------------------------
{
	displayName: 'Vacation ID',
	name: 'vacationId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['vacation'],
			operation: ['approve'],
		},
	},
	default: '',
	description: 'UUID of the vacation request to approve',
},

// ----------------------------------
//         Vacation: Decline
// ----------------------------------
{
	displayName: 'Vacation ID',
	name: 'vacationId',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['vacation'],
			operation: ['decline'],
		},
	},
	default: '',
	description: 'UUID of the vacation request to decline/cancel',
},
{
	displayName: 'Reason',
	name: 'reason',
	type: 'string',
	displayOptions: {
		show: {
			resource: ['vacation'],
			operation: ['decline'],
		},
	},
	default: '',
	description: 'Optional reason for declining/cancelling (visible in history)',
},

// ----------------------------------
//         Vacation: Get History
// ----------------------------------
{
	displayName: 'Return All',
	name: 'returnAll',
	type: 'boolean',
	displayOptions: {
		show: {
			resource: ['vacation'],
			operation: ['getHistory'],
		},
	},
	default: false,
	description: 'Whether to return all results or only up to a given limit',
},
{
	displayName: 'Limit',
	name: 'limit',
	type: 'number',
	displayOptions: {
		show: {
			resource: ['vacation'],
			operation: ['getHistory'],
			returnAll: [false],
		},
	},
	default: 50,
	typeOptions: {
		minValue: 1,
		maxValue: 500,
	},
	description: 'Max number of results to return',
},
{
	displayName: 'Filters',
	name: 'filters',
	type: 'collection',
	placeholder: 'Add Filter',
	default: {},
	displayOptions: {
		show: {
			resource: ['vacation'],
			operation: ['getHistory'],
		},
	},
	options: [
		{
			displayName: 'Team ID',
			name: 'teamId',
			type: 'string',
			default: '',
			description: 'Filter by team UUID',
		},
		{
			displayName: 'Status',
			name: 'status',
			type: 'multiOptions',
			options: [
				{ name: 'Rejected', value: 'Rejected' },
				{ name: 'Cancelled', value: 'Cancelled' },
				{ name: 'Approved', value: 'Approved' },
			],
			default: [],
			description: 'Filter by status',
		},
		{
			displayName: 'Date From',
			name: 'dateFrom',
			type: 'dateTime',
			default: '',
			description: 'Filter vacations starting from this date',
		},
		{
			displayName: 'Date To',
			name: 'dateTo',
			type: 'dateTime',
			default: '',
			description: 'Filter vacations ending before this date',
		},
	],
},

// ----------------------------------
//         Workspace: Upload File
// ----------------------------------
{
	displayName: 'Binary Property',
	name: 'binaryPropertyName',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['workspace'],
			operation: ['uploadFile'],
		},
	},
	default: 'data',
	description: 'Name of the binary property containing the file to upload',
},
{
	displayName: 'File Type',
	name: 'fileType',
	type: 'options',
	options: [
		{ name: 'Logo', value: 'logo' },
		{ name: 'Avatar', value: 'avatar' },
		{ name: 'Document', value: 'document' },
		{ name: 'Other', value: '' },
	],
	displayOptions: {
		show: {
			resource: ['workspace'],
			operation: ['uploadFile'],
		},
	},
	default: '',
	description: 'Optional category for the uploaded file',
},

// ----------------------------------
//         Workspace: List Users
// ----------------------------------
{
	displayName: 'Filters',
	name: 'filters',
	type: 'collection',
	placeholder: 'Add Filter',
	default: {},
	displayOptions: {
		show: {
			resource: ['workspace'],
			operation: ['listUsers'],
		},
	},
	options: [
		{
			displayName: 'User Type',
			name: 'type',
			type: 'options',
			options: [
				{ name: 'All Types', value: '' },
				{ name: 'Employee', value: 'Employee' },
				{ name: 'Organization Member', value: 'OrganizationMember' },
				{ name: 'Leadtime Support', value: 'LeadtimeSupport' },
				{ name: 'Helpdesk User', value: 'HelpdeskUser' },
			],
			default: '',
			description: 'Filter by user type',
		},
		{
			displayName: 'Include Deleted',
			name: 'includeDeleted',
			type: 'boolean',
			default: true,
			description: 'Whether to include deleted users',
		},
	],
},

// ----------------------------------
//         Workspace: Quick Search
// ----------------------------------
{
	displayName: 'Search Term',
	name: 'term',
	type: 'string',
	required: true,
	displayOptions: {
		show: {
			resource: ['workspace'],
			operation: ['quickSearch'],
		},
	},
	default: '',
	description: 'Search term to match against entity names and titles (case-insensitive)',
},
],
};

	methods = {
		loadOptions: {
			// Load projects from Leadtime API
			async loadProjects(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				try {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/projects',
							headers: { 'Accept': 'application/json' },
						},
					) as IDataObject | IDataObject[];

					// Handle both direct array and { items: [...] } response formats
					const projects = Array.isArray(response) 
						? response 
						: (response.items as IDataObject[] || []);

					return projects.map((project: IDataObject) => ({
						name: `${project.shortName} - ${project.name}`,
						value: project.id as string,
					}));
				} catch (error) {
					const errorMessage = error instanceof Error ? error.message : String(error);
					throw new Error(`Failed to load projects: ${errorMessage}`);
				}
			},

			// Load task statuses from Leadtime API
			async loadTaskStatuses(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				try {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/tasks/statuses',
							headers: { 'Accept': 'application/json' },
						},
					) as IDataObject | IDataObject[];

					const statuses = Array.isArray(response) 
						? response 
						: (response.items as IDataObject[] || []);

					return statuses.map((status: IDataObject) => ({
						name: status.name as string,
						value: status.id as string,
					}));
				} catch (error) {
					const errorMessage = error instanceof Error ? error.message : String(error);
					throw new Error(`Failed to load task statuses: ${errorMessage}`);
				}
			},

			// Load task types from Leadtime API
			async loadTaskTypes(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				try {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/tasks/types',
							headers: { 'Accept': 'application/json' },
						},
					) as IDataObject | IDataObject[];

					const types = Array.isArray(response) 
						? response 
						: (response.items as IDataObject[] || []);

					return types.map((type: IDataObject) => ({
						name: type.name as string,
						value: type.id as string,
					}));
				} catch (error) {
					const errorMessage = error instanceof Error ? error.message : String(error);
					throw new Error(`Failed to load task types: ${errorMessage}`);
				}
			},

			// Load employees from Leadtime API
			async loadEmployees(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				try {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/employees',
							headers: { 'Accept': 'application/json' },
						},
					) as IDataObject | IDataObject[];

					const employees = Array.isArray(response) 
						? response 
						: (response.items as IDataObject[] || []);

					return employees.map((employee: IDataObject) => ({
						name: `${employee.firstName} ${employee.lastName}`,
						value: employee.id as string,
					}));
			} catch (error) {
				const errorMessage = error instanceof Error ? error.message : String(error);
				throw new Error(`Failed to load employees: ${errorMessage}`);
			}
		},

		// Load teams from Leadtime API
		async loadTeams(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
			try {
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/teams',
						headers: { 'Accept': 'application/json' },
					},
				) as IDataObject[];

				// Response is an array of teams
				return response.map((team: IDataObject) => ({
					name: `${team.icon} ${team.name}`,
					value: team.id as string,
				}));
			} catch (error) {
				const errorMessage = error instanceof Error ? error.message : String(error);
				throw new Error(`Failed to load teams: ${errorMessage}`);
			}
		},

		// Load task types enabled for a specific project
		async loadProjectTaskTypes(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				try {
					let projectId: string;
					try {
						projectId = this.getNodeParameter('projectId', 0) as string;
					} catch {
						return [{ name: '-- Select a project first --', value: '' }];
					}

					if (!projectId) {
						return [{ name: '-- Select a project first --', value: '' }];
					}

					// 1. Get project with enabled TaskType IDs
					const project = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: `https://leadtime.app/api/public/projects/${projectId}`,
							headers: { 'Accept': 'application/json' },
						},
					) as IDataObject;

					const projectTypeIds = (project.taskTypes as string[]) || [];

					if (projectTypeIds.length === 0) {
						return [{ name: '-- No task types in project --', value: '' }];
					}

					// 2. Get all TaskTypes with details
					const allTypes = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/tasks/types',
							headers: { 'Accept': 'application/json' },
						},
					) as IDataObject | IDataObject[];

					const types = Array.isArray(allTypes) ? allTypes : (allTypes.items as IDataObject[] || []);

					// 3. Filter to project-specific types
					return types
						.filter((type: IDataObject) => projectTypeIds.includes(type.id as string))
						.map((type: IDataObject) => ({
							name: type.name as string,
							value: type.id as string,
						}));
				} catch (error) {
					const errorMessage = error instanceof Error ? error.message : String(error);
					return [{ name: `-- Error: ${errorMessage} --`, value: '' }];
				}
			},

			// Load statuses allowed for a specific task type
			async loadTypeStatuses(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				try {
					let typeId: string;
					try {
						typeId = this.getNodeParameter('typeId', 0) as string;
					} catch {
						return [{ name: '-- Select a task type first --', value: '' }];
					}

					if (!typeId) {
						return [{ name: '-- Select a task type first --', value: '' }];
					}

					// 1. Get TaskType with allowed status IDs
					const allTypes = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/tasks/types',
							headers: { 'Accept': 'application/json' },
						},
					) as IDataObject | IDataObject[];

					const types = Array.isArray(allTypes) ? allTypes : (allTypes.items as IDataObject[] || []);
					const selectedType = types.find((t: IDataObject) => t.id === typeId);
					const typeStatusIds = (selectedType?.statuses as string[]) || [];

					if (typeStatusIds.length === 0) {
						return [{ name: '-- No statuses for this type --', value: '' }];
					}

					// 2. Get all status definitions
					const allStatuses = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/tasks/statuses',
							headers: { 'Accept': 'application/json' },
						},
					) as IDataObject | IDataObject[];

					const statuses = Array.isArray(allStatuses) ? allStatuses : (allStatuses.items as IDataObject[] || []);

					// 3. Filter to allowed statuses for this type
					return statuses
						.filter((status: IDataObject) => typeStatusIds.includes(status.id as string))
						.map((status: IDataObject) => ({
							name: status.name as string,
							value: status.id as string,
						}));
			} catch (error) {
				const errorMessage = error instanceof Error ? error.message : String(error);
				return [{ name: `-- Error: ${errorMessage} --`, value: '' }];
			}
		},

		// Load project categories
		async loadProjectCategories(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
			try {
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/projects/categories',
						headers: { 'Accept': 'application/json' },
					},
				);

			const categories = Array.isArray(response) ? response : [];
			return categories.map((category: any) => ({
				name: category.name,
				value: category.id,
			}));
		} catch (error: any) {
			// @ts-ignore
			console.error('Error loading project categories:', error.message);
			return [];
		}
	},

	// Load project statuses
	async loadProjectStatuses(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
		try {
			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/projects/statuses',
					headers: { 'Accept': 'application/json' },
				},
			);

			const statuses = Array.isArray(response) ? response : [];
			return statuses.map((status: any) => ({
				name: status.name,
				value: status.id,
			}));
		} catch (error: any) {
			// @ts-ignore
			console.error('Error loading project statuses:', error.message);
			return [];
		}
	},

	// Load project phases
	async loadProjectPhases(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
		try {
			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/projects/phases',
					headers: { 'Accept': 'application/json' },
				},
			);

			const phases = Array.isArray(response) ? response : [];
			return phases.map((phase: any) => ({
				name: phase.name,
				value: phase.id,
			}));
		} catch (error: any) {
			// @ts-ignore
			console.error('Error loading project phases:', error.message);
			return [];
		}
	},

		// Load activities for time tracking
		async loadActivities(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
			try {
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/tasks/activities',
						headers: { 'Accept': 'application/json' },
					},
				) as IDataObject | IDataObject[];

				const activities = Array.isArray(response) ? response : (response.items as IDataObject[] || []);

				return activities.map((activity: IDataObject) => ({
					name: activity.name as string,
					value: activity.id as string,
				}));
			} catch (error) {
				const errorMessage = error instanceof Error ? error.message : String(error);
				// eslint-disable-next-line no-console
				// @ts-ignore
				console.error('Error loading activities:', errorMessage);
				return [];
			}
		},

		// Load users from project teams
		async loadProjectUsers(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				try {
					let projectId: string;
					try {
						projectId = this.getNodeParameter('projectId', 0) as string;
					} catch {
						return [{ name: '-- Select a project first --', value: '' }];
					}

					if (!projectId) {
						return [{ name: '-- Select a project first --', value: '' }];
					}

					// eslint-disable-next-line no-console
					// @ts-ignore
					console.log('=== loadProjectUsers START ===');
					// eslint-disable-next-line no-console
					// @ts-ignore
					console.log('Project ID:', projectId);

					// Get project details
					const project = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: `https://leadtime.app/api/public/projects/${projectId}`,
							headers: { 'Accept': 'application/json' },
						},
					) as IDataObject;

					const projectUserIds = (project.users as string[]) || [];
					const projectTeamIds = (project.teams as string[]) || [];

					// eslint-disable-next-line no-console
					// @ts-ignore
					console.log('Direct user IDs:', projectUserIds);
					// eslint-disable-next-line no-console
					// @ts-ignore
					console.log('Team IDs:', projectTeamIds);

					const usersMap = new Map<string, INodePropertyOptions>();

					// Get users from teams
					for (const teamId of projectTeamIds) {
						try {
							const team = await this.helpers.httpRequestWithAuthentication.call(
								this,
								'leadtimeApi',
								{
									method: 'GET',
									url: `https://leadtime.app/api/public/teams/${teamId}`,
									headers: { 'Accept': 'application/json' },
								},
							) as IDataObject;

							const teamName = team.name as string || teamId;
							const teamUsers = (team.users as IDataObject[]) || [];

							// eslint-disable-next-line no-console
							// @ts-ignore
							console.log(`Team "${teamName}" has ${teamUsers.length} users`);

							for (const user of teamUsers) {
								usersMap.set(user.id as string, {
									name: `${user.firstName} ${user.lastName}`,
									value: user.id as string,
								});
							}
						} catch (teamError) {
							const errorMessage = teamError instanceof Error ? teamError.message : String(teamError);
							// eslint-disable-next-line no-console
							// @ts-ignore
							console.error(`Error loading team ${teamId}:`, errorMessage);
						}
					}

					// eslint-disable-next-line no-console
					// @ts-ignore
					console.log('Users from teams:', usersMap.size);

				// ALWAYS load direct users if there are any
				if (projectUserIds.length > 0) {
					// eslint-disable-next-line no-console
					// @ts-ignore
					console.log('Loading direct users...');
					try {
						// Load workspace users (without query parameters - API doesn't accept them)
						const allUsers = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'leadtimeApi',
							{
								method: 'GET',
								url: 'https://leadtime.app/api/public/workspace/users',
								headers: { 'Accept': 'application/json' },
							},
						) as IDataObject | IDataObject[];

						const users = Array.isArray(allUsers) ? allUsers : (allUsers.items as IDataObject[] || []);

						// eslint-disable-next-line no-console
						// @ts-ignore
						console.log('Workspace users loaded:', users.length);

						// Client-side filtering: only users assigned to the project
						for (const user of users) {
							if (projectUserIds.includes(user.id as string)) {
								// eslint-disable-next-line no-console
								// @ts-ignore
								console.log(`Found direct user: ${user.name} (${user.id})`);
								if (!usersMap.has(user.id as string)) {
									usersMap.set(user.id as string, {
										name: user.position
											? `${user.name} (${user.position})`
											: (user.name as string),
										value: user.id as string,
									});
								} else {
									// eslint-disable-next-line no-console
									// @ts-ignore
									console.log('  -> Already in map from team');
								}
							}
						}
						} catch (usersError) {
							const errorMessage = usersError instanceof Error ? usersError.message : String(usersError);
							// eslint-disable-next-line no-console
							// @ts-ignore
							console.error('Error loading workspace users:', errorMessage);
						}
					} else {
						// eslint-disable-next-line no-console
						// @ts-ignore
						console.log('No direct users to load');
					}

					// eslint-disable-next-line no-console
					// @ts-ignore
					console.log('=== FINAL user count:', usersMap.size, '===');

					if (usersMap.size === 0) {
						return [{ name: '-- No users assigned to project --', value: '' }];
					}

					return Array.from(usersMap.values()).sort((a, b) =>
						a.name.localeCompare(b.name)
					);

				} catch (error) {
					const errorMessage = error instanceof Error ? error.message : String(error);
					// eslint-disable-next-line no-console
					// @ts-ignore
					console.error('Error in loadProjectUsers:', errorMessage);
					return [{ name: `-- Error: ${errorMessage} --`, value: '' }];
				}
			},
		},
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];
		const resource = this.getNodeParameter('resource', 0);
		const operation = this.getNodeParameter('operation', 0);

	// Process each input item
	for (let i = 0; i < items.length; i++) {
		try {
			// ----------------------------------
			//         Administration
			// ----------------------------------
			if (resource === 'administration') {
			if (operation === 'getSubscriptionStatus') {
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/administration/subscription-status',
						headers: {
							'Accept': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'getBasicSettings') {
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/administration/basic-settings',
						headers: {
							'Accept': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'updateBasicSettings') {
				const updateFields = this.getNodeParameter('updateFields', i) as IDataObject;

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'PATCH',
						url: 'https://leadtime.app/api/public/administration/basic-settings',
						body: updateFields,
						headers: {
							'Accept': 'application/json',
							'Content-Type': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'getCompanySettings') {
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/administration/company-settings',
						headers: {
							'Accept': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'updateCompanySettings') {
				const updateFields = this.getNodeParameter('updateFields', i) as IDataObject;

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'PATCH',
						url: 'https://leadtime.app/api/public/administration/company-settings',
						body: updateFields,
						headers: {
							'Accept': 'application/json',
							'Content-Type': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'listPermissions') {
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/administration/permissions',
						headers: {
							'Accept': 'application/json',
						},
					},
				) as IDataObject[];

				// Response is an array
				for (const permission of response) {
					returnData.push({ json: permission });
				}
			}
		}

			// ----------------------------------
			//         Product Catalog
			// ----------------------------------
			if (resource === 'productCatalog') {
			if (operation === 'getMany') {
				// Only execute once for the entire batch
				if (i === 0) {
					const returnAll = this.getNodeParameter('returnAll', 0) as boolean;
					const additionalOptions = this.getNodeParameter('additionalOptions', 0) as IDataObject;

					const qs: IDataObject = {};

					if (!returnAll) {
						const limit = this.getNodeParameter('limit', 0) as number;
						qs.pageSize = additionalOptions.pageSize || limit;
						qs.page = additionalOptions.page || 1;
					}

					if (additionalOptions.quickSearch) {
						qs.quickSearch = additionalOptions.quickSearch;
					}

					// Product Type Filter
					if (additionalOptions.productType) {
						const filters = JSON.stringify([{
							type: 'set',
							fieldName: 'type',
							value: {
								comparison: 'in',
								value: [additionalOptions.productType],
							},
						}]);
						qs.filters = filters;
					}

					// Category Filter
					if (additionalOptions.categoryId) {
						const categoryFilter = {
							type: 'set',
							fieldName: 'categoryId',
							value: {
								comparison: 'in',
								value: [additionalOptions.categoryId],
							},
						};

						if (qs.filters) {
							const existingFilters = JSON.parse(qs.filters as string);
							existingFilters.push(categoryFilter);
							qs.filters = JSON.stringify(existingFilters);
						} else {
							qs.filters = JSON.stringify([categoryFilter]);
						}
					}

					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/administration/product-catalog',
							qs,
							headers: {
								'Accept': 'application/json',
							},
						},
					) as IDataObject;

					const products = (response.items as IDataObject[]) || [];
					for (const product of products) {
						returnData.push({ json: product });
					}
				}
			}

			if (operation === 'get') {
				const productId = this.getNodeParameter('productId', i) as string;

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: `https://leadtime.app/api/public/administration/product-catalog/${productId}`,
						headers: {
							'Accept': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'create') {
				const name = this.getNodeParameter('name', i) as string;
				const productNumber = this.getNodeParameter('productNumber', i) as string;
				const type = this.getNodeParameter('type', i) as string;
				const unit = this.getNodeParameter('unit', i) as string;
				const additionalFields = this.getNodeParameter('additionalFields', i) as IDataObject;

				const body: IDataObject = {
					name,
					productNumber,
					type,
					unit,
				};

				if (additionalFields.description) body.description = additionalFields.description;
				if (additionalFields.categoryId) body.categoryId = additionalFields.categoryId;
				if (additionalFields.netPrice !== undefined) body.netPrice = additionalFields.netPrice;
				if (additionalFields.taxRate !== undefined) body.taxRate = additionalFields.taxRate;
				if (additionalFields.imageId) body.imageId = additionalFields.imageId;
				if (typeof additionalFields.hasVariants === 'boolean') body.hasVariants = additionalFields.hasVariants;

				// Parse JSON fields
				if (additionalFields.variants) {
					try {
						body.variants = JSON.parse(additionalFields.variants as string);
					} catch (error) {
						throw new Error('Invalid variants JSON');
					}
				}

				if (additionalFields.options) {
					try {
						body.options = JSON.parse(additionalFields.options as string);
					} catch (error) {
						throw new Error('Invalid options JSON');
					}
				}

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'POST',
						url: 'https://leadtime.app/api/public/administration/product-catalog',
						body,
						headers: {
							'Accept': 'application/json',
							'Content-Type': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'update') {
				const productId = this.getNodeParameter('productId', i) as string;
				const name = this.getNodeParameter('name', i) as string;
				const productNumber = this.getNodeParameter('productNumber', i) as string;
				const type = this.getNodeParameter('type', i) as string;
				const unit = this.getNodeParameter('unit', i) as string;
				const updateFields = this.getNodeParameter('updateFields', i) as IDataObject;

				const body: IDataObject = {
					name,
					productNumber,
					type,
					unit,
					...updateFields,
				};

				// Parse JSON fields
				if (updateFields.variants) {
					try {
						body.variants = JSON.parse(updateFields.variants as string);
					} catch (error) {
						throw new Error('Invalid variants JSON');
					}
				}

				if (updateFields.options) {
					try {
						body.options = JSON.parse(updateFields.options as string);
					} catch (error) {
						throw new Error('Invalid options JSON');
					}
				}

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'PUT',
						url: `https://leadtime.app/api/public/administration/product-catalog/${productId}`,
						body,
						headers: {
							'Accept': 'application/json',
							'Content-Type': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'delete') {
				const productId = this.getNodeParameter('productId', i) as string;

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'DELETE',
						url: `https://leadtime.app/api/public/administration/product-catalog/${productId}`,
						headers: {
							'Accept': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}
		}

			// ----------------------------------
			//         Product Category
			// ----------------------------------
			if (resource === 'productCategory') {
			if (operation === 'getMany') {
				// Only execute once for the entire batch
				if (i === 0) {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/administration/product-categories',
							headers: {
								'Accept': 'application/json',
							},
						},
					) as IDataObject[];

					for (const category of response) {
						returnData.push({ json: category });
					}
				}
			}

			if (operation === 'get') {
				const categoryId = this.getNodeParameter('categoryId', i) as string;

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: `https://leadtime.app/api/public/administration/product-categories/${categoryId}`,
						headers: {
							'Accept': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'delete') {
				const categoryId = this.getNodeParameter('categoryId', i) as string;

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'DELETE',
						url: `https://leadtime.app/api/public/administration/product-categories/${categoryId}`,
						headers: {
							'Accept': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}
		}

			// ----------------------------------
			//         Role
			// ----------------------------------
			if (resource === 'role') {
			if (operation === 'getMany') {
				// Only execute once for the entire batch
				if (i === 0) {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/administration/roles',
							headers: {
								'Accept': 'application/json',
							},
						},
					) as IDataObject[];

					for (const role of response) {
						returnData.push({ json: role });
					}
				}
			}

			if (operation === 'get') {
				const roleId = this.getNodeParameter('roleId', i) as string;

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: `https://leadtime.app/api/public/administration/roles/${roleId}`,
						headers: {
							'Accept': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}
		}

			// ----------------------------------
			//         VAT Rate
			// ----------------------------------
			if (resource === 'vatRate') {
			if (operation === 'getMany') {
				// Only execute once for the entire batch
				if (i === 0) {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/administration/vat-rates',
							headers: {
								'Accept': 'application/json',
							},
						},
					) as IDataObject[];

					for (const vatRate of response) {
						returnData.push({ json: vatRate });
					}
				}
			}
		}

			// ----------------------------------
			//         Task Settings
			// ----------------------------------
			if (resource === 'taskSettings') {
			if (operation === 'getCustomFields') {
				// Only execute once for the entire batch
				if (i === 0) {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/administration/task-settings/custom-fields',
							headers: {
								'Accept': 'application/json',
							},
						},
					) as IDataObject[];

					for (const field of response) {
						returnData.push({ json: field });
					}
				}
			}

			if (operation === 'getActivities') {
				// Only execute once for the entire batch
				if (i === 0) {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/administration/task-settings/activities',
							headers: {
								'Accept': 'application/json',
							},
						},
					) as IDataObject[];

					for (const activity of response) {
						returnData.push({ json: activity });
					}
				}
			}

			if (operation === 'getStatuses') {
				// Only execute once for the entire batch
				if (i === 0) {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/administration/task-settings/statuses',
							headers: {
								'Accept': 'application/json',
							},
						},
					) as IDataObject[];

					for (const status of response) {
						returnData.push({ json: status });
					}
				}
			}

			if (operation === 'getTypes') {
				// Only execute once for the entire batch
				if (i === 0) {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/administration/task-settings/types',
							headers: {
								'Accept': 'application/json',
							},
						},
					) as IDataObject[];

					for (const type of response) {
						returnData.push({ json: type });
					}
				}
			}
		}

			// ----------------------------------
			//         Project Settings
			// ----------------------------------
			if (resource === 'projectSettings') {
			if (operation === 'getCategories') {
				// Only execute once for the entire batch
				if (i === 0) {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/administration/project-settings/categories',
							headers: {
								'Accept': 'application/json',
							},
						},
					) as IDataObject[];

					for (const category of response) {
						returnData.push({ json: category });
					}
				}
			}

			if (operation === 'getCategory') {
				const categoryId = this.getNodeParameter('categoryId', i) as string;

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: `https://leadtime.app/api/public/administration/project-settings/categories/${categoryId}`,
						headers: {
							'Accept': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'getStatuses') {
				// Only execute once for the entire batch
				if (i === 0) {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/administration/project-settings/statuses',
							headers: {
								'Accept': 'application/json',
							},
						},
					) as IDataObject[];

					for (const status of response) {
						returnData.push({ json: status });
					}
				}
			}

			if (operation === 'getStatus') {
				const statusId = this.getNodeParameter('statusId', i) as string;

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: `https://leadtime.app/api/public/administration/project-settings/statuses/${statusId}`,
						headers: {
							'Accept': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'getPhases') {
				// Only execute once for the entire batch
				if (i === 0) {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/administration/project-settings/phases',
							headers: {
								'Accept': 'application/json',
							},
						},
					) as IDataObject[];

					for (const phase of response) {
						returnData.push({ json: phase });
					}
				}
			}

			if (operation === 'getPhase') {
				const phaseId = this.getNodeParameter('phaseId', i) as string;

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: `https://leadtime.app/api/public/administration/project-settings/phases/${phaseId}`,
						headers: {
							'Accept': 'application/json',
						},
					},
				);
				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'getCustomFields') {
				// Only execute once for the entire batch
				if (i === 0) {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/administration/project-settings/custom-fields',
							headers: {
								'Accept': 'application/json',
							},
						},
					) as IDataObject[];

					for (const field of response) {
						returnData.push({ json: field });
					}
				}
			}

			if (operation === 'getSupportContingents') {
				// Only execute once for the entire batch
				if (i === 0) {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/administration/project-settings/support-contingents',
							headers: {
								'Accept': 'application/json',
							},
						},
					) as IDataObject[];

					for (const contingent of response) {
						returnData.push({ json: contingent });
					}
				}
			}
		}

			// ----------------------------------
			//         Account
			// ----------------------------------
			if (resource === 'account') {
			if (operation === 'getInfo') {
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/account/info',
						headers: { 'Accept': 'application/json' },
					},
				);

				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'getEmployeeData') {
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/account/employee/data',
						headers: { 'Accept': 'application/json' },
					},
				);

				returnData.push({ json: response as IDataObject });
			}

			if (operation === 'updateEmployeeData') {
				const updateFields = this.getNodeParameter('updateFields', i) as IDataObject;

				const body: IDataObject = {};

				// Nur gesetzte Felder senden
				if (updateFields.firstName) body.firstName = updateFields.firstName;
				if (updateFields.lastName) body.lastName = updateFields.lastName;
				if (updateFields.email) body.email = updateFields.email;
				if (updateFields.phone) body.phone = updateFields.phone;
				if (updateFields.title) body.title = updateFields.title;
				if (updateFields.degree) body.degree = updateFields.degree;
				if (updateFields.birthDate) body.birthDate = updateFields.birthDate;
				if (updateFields.addressStreet) body.addressStreet = updateFields.addressStreet;
				if (updateFields.addressHouseNumber) body.addressHouseNumber = updateFields.addressHouseNumber;
				if (updateFields.addressZip) body.addressZip = updateFields.addressZip;
				if (updateFields.addressCity) body.addressCity = updateFields.addressCity;
				if (updateFields.addressCountry) body.addressCountry = updateFields.addressCountry;

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'POST',
						url: 'https://leadtime.app/api/public/account/employee/data',
						body,
						headers: {
							'Accept': 'application/json',
							'Content-Type': 'application/json',
						},
					},
				);

			returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Attendance
// ----------------------------------
if (resource === 'attendance') {
	
	if (operation === 'createOrUpdateAttendance') {
		const date = this.getNodeParameter('date', i) as string;
		const timeFrom = this.getNodeParameter('timeFrom', i) as string;
		const timeTo = this.getNodeParameter('timeTo', i, '') as string;
		const mood = this.getNodeParameter('mood', i) as string;
		const comment = this.getNodeParameter('comment', i, '') as string;

		const body: IDataObject = {
			date,
			timeFrom,
			mood,
		};

		if (timeTo) {
			body.timeTo = timeTo;
		}

		if (comment) {
			body.comment = comment;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: 'https://leadtime.app/api/public/attendance',
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'deleteAttendance') {
		const date = this.getNodeParameter('date', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'DELETE',
				url: 'https://leadtime.app/api/public/attendance',
				body: { date },
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Contact
// ----------------------------------
if (resource === 'contact') {
	
	if (operation === 'getContacts') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;
			const contactType = this.getNodeParameter('contactType', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			if (contactType) {
				const filters = JSON.stringify([{
					type: 'set',
					fieldName: 'type',
					value: { comparison: 'in', value: [contactType] },
				}]);
				qs.filters = filters;
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/contacts/grid',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}
}

// ----------------------------------
//         Employee
// ----------------------------------
if (resource === 'employee') {
	
	if (operation === 'getEmployees') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;
			const isActive = this.getNodeParameter('isActive', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			if (isActive !== '') {
				const filters = JSON.stringify([{
					type: 'boolean',
					fieldName: 'isActive',
					value: { comparison: 'equal', value: isActive === 'true' },
				}]);
				qs.filters = filters;
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/employees/grid',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}

	if (operation === 'getEmployee') {
		const employeeId = this.getNodeParameter('employeeId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/employees/${employeeId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'createEmployee') {
		const firstName = this.getNodeParameter('firstName', i) as string;
		const lastName = this.getNodeParameter('lastName', i) as string;
		const email = this.getNodeParameter('email', i) as string;
		const roleId = this.getNodeParameter('roleId', i) as string;
		const additionalFields = this.getNodeParameter('additionalFields', i) as IDataObject;

		const body: IDataObject = {
			firstName,
			lastName,
			email,
			roleId,
		};

		if (additionalFields.position) {
			body.position = additionalFields.position;
		}

		if (typeof additionalFields.canLogin === 'boolean') {
			body.canLogin = additionalFields.canLogin;
		}

		if (additionalFields.teams) {
			const teamsString = additionalFields.teams as string;
			body.teams = teamsString.split(',').map(t => t.trim()).filter(t => t !== '');
		}

		if (additionalFields.avatarId) {
			body.avatarId = additionalFields.avatarId;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: 'https://leadtime.app/api/public/employees',
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'updateEmployee') {
		const employeeId = this.getNodeParameter('employeeId', i) as string;
		const updateFields = this.getNodeParameter('updateFields', i) as IDataObject;

		const body: IDataObject = {};

		if (updateFields.firstName) body.firstName = updateFields.firstName;
		if (updateFields.lastName) body.lastName = updateFields.lastName;
		if (updateFields.email) body.email = updateFields.email;
		if (updateFields.title) body.title = updateFields.title;
		if (updateFields.degree) body.degree = updateFields.degree;
		if (updateFields.position) body.position = updateFields.position;
		if (updateFields.phone) body.phone = updateFields.phone;
		if (updateFields.addressStreet) body.addressStreet = updateFields.addressStreet;
		if (updateFields.addressHouseNumber) body.addressHouseNumber = updateFields.addressHouseNumber;
		if (updateFields.addressZip) body.addressZip = updateFields.addressZip;
		if (updateFields.addressCity) body.addressCity = updateFields.addressCity;
		if (updateFields.addressCountry) body.addressCountry = updateFields.addressCountry;
		if (updateFields.birthDate) body.birthDate = updateFields.birthDate;
		if (updateFields.roleId) body.roleId = updateFields.roleId;
		
		if (typeof updateFields.canLogin === 'boolean') {
			body.canLogin = updateFields.canLogin;
		}

		if (updateFields.teams) {
			const teamsString = updateFields.teams as string;
			body.teams = teamsString.split(',').map(t => t.trim()).filter(t => t !== '');
		}

		if (updateFields.avatarId) body.avatarId = updateFields.avatarId;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'PATCH',
				url: `https://leadtime.app/api/public/employees/${employeeId}`,
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'deleteEmployee') {
		const employeeId = this.getNodeParameter('employeeId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'DELETE',
				url: `https://leadtime.app/api/public/employees/${employeeId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Employee Time Off
// ----------------------------------
	if (resource === 'employeeTimeOff') {
		
		if (operation === 'getFutureVacations') {
			// Only execute once, not for each input item
			if (i === 0) {
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/account/employee/vacations/future',
						headers: { 'Accept': 'application/json' },
					},
				);
				const items = Array.isArray(response) ? response : [response];
				returnData.push(...items.map((item: any) => ({ json: item })));
			}
		}

		if (operation === 'getVacationStats') {
			// Only execute once, not for each input item
			if (i === 0) {
				const year = this.getNodeParameter('year', 0, new Date().getFullYear()) as number;
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/account/employee/vacations/stats',
						qs: { year },
						headers: { 'Accept': 'application/json' },
					},
				);
				returnData.push({ json: response as IDataObject });
			}
		}

		if (operation === 'getVacationHistory') {
			// Only execute once, not for each input item
			if (i === 0) {
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/account/employee/vacations/history',
						headers: { 'Accept': 'application/json' },
					},
				);
				const items = (response as any).items || (Array.isArray(response) ? response : [response]);
				returnData.push(...items.map((item: any) => ({ json: item })));
			}
		}

		if (operation === 'getVacationCompensation') {
			// Only execute once, not for each input item
			if (i === 0) {
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/account/employee/vacations/compensation',
						headers: { 'Accept': 'application/json' },
					},
				);
				const items = Array.isArray(response) ? response : [response];
				returnData.push(...items.map((item: any) => ({ json: item })));
			}
		}

		if (operation === 'requestVacation') {
			const dateFrom = this.getNodeParameter('dateFrom', i) as string;
			const dateTo = this.getNodeParameter('dateTo', i) as string;

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'POST',
					url: 'https://leadtime.app/api/public/account/employee/vacations/request',
					body: {
						dateFrom,
						dateTo,
					},
					headers: {
						'Accept': 'application/json',
						'Content-Type': 'application/json',
					},
				},
			);
			returnData.push({ json: response as IDataObject });
		}

		if (operation === 'getSickDays') {
			// Only execute once, not for each input item
			if (i === 0) {
				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'GET',
						url: 'https://leadtime.app/api/public/account/employee/sick-days',
						headers: { 'Accept': 'application/json' },
					},
				);
				const items = (response as any).items || (Array.isArray(response) ? response : [response]);
				returnData.push(...items.map((item: any) => ({ json: item })));
			}
		}

		if (operation === 'requestSickDays') {
			const dateFrom = this.getNodeParameter('dateFrom', i) as string;
			const dateTo = this.getNodeParameter('dateTo', i) as string;
			const comment = this.getNodeParameter('comment', i, '') as string;

			const body: IDataObject = {
				dateFrom,
				dateTo,
			};

			if (comment) {
				body.comment = comment;
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'POST',
					url: 'https://leadtime.app/api/public/account/employee/sick-days/request',
					body,
					headers: {
						'Accept': 'application/json',
						'Content-Type': 'application/json',
					},
				},
			);
			returnData.push({ json: response as IDataObject });
		}

		if (operation === 'updateVacation') {
			const vacationId = this.getNodeParameter('vacationId', i) as string;
			const dateFrom = this.getNodeParameter('dateFrom', i) as string;
			const dateTo = this.getNodeParameter('dateTo', i) as string;

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'PUT',
					url: `https://leadtime.app/api/public/account/employee/vacations/${vacationId}`,
					body: {
						dateFrom,
						dateTo,
					},
					headers: {
						'Accept': 'application/json',
						'Content-Type': 'application/json',
					},
				},
			);
			returnData.push({ json: response as IDataObject });
		}

		if (operation === 'cancelVacation') {
			const vacationId = this.getNodeParameter('vacationId', i) as string;

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'DELETE',
					url: `https://leadtime.app/api/public/account/employee/vacations/${vacationId}`,
					headers: { 'Accept': 'application/json' },
				},
			);
			returnData.push({ json: response as IDataObject });
		}

		if (operation === 'updateSickDays') {
			const sickDaysId = this.getNodeParameter('sickDaysId', i) as string;
			const dateFrom = this.getNodeParameter('dateFrom', i) as string;
			const dateTo = this.getNodeParameter('dateTo', i) as string;
			const comment = this.getNodeParameter('comment', i, '') as string;
			const attachedFilesIds = this.getNodeParameter('attachedFilesIds', i, '') as string;

			const body: IDataObject = {
				dateFrom,
				dateTo,
			};

			if (comment) {
				body.comment = comment;
			}

			if (attachedFilesIds) {
				body.attachedFilesIds = attachedFilesIds.split(',').map(id => id.trim()).filter(id => id !== '');
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'PUT',
					url: `https://leadtime.app/api/public/account/employee/sick-days/${sickDaysId}`,
					body,
					headers: {
						'Accept': 'application/json',
						'Content-Type': 'application/json',
					},
				},
			);
			returnData.push({ json: response as IDataObject });
		}

		if (operation === 'deleteSickDays') {
			const sickDaysId = this.getNodeParameter('sickDaysId', i) as string;

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'DELETE',
					url: `https://leadtime.app/api/public/account/employee/sick-days/${sickDaysId}`,
					headers: { 'Accept': 'application/json' },
				},
			);
		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Invoice
// ----------------------------------
if (resource === 'invoice') {
	
	if (operation === 'getNewInvoices') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/billing/invoices/new',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}

	if (operation === 'getPaidInvoices') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/billing/invoices/paid',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}

	if (operation === 'getCanceledInvoices') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/billing/invoices/canceled',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}

	if (operation === 'getOverdueInvoices') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/billing/invoices/overdue',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}

	if (operation === 'getInvoice') {
		const invoiceId = this.getNodeParameter('invoiceId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/billing/invoices/${invoiceId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'deleteInvoice') {
		const invoiceId = this.getNodeParameter('invoiceId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'DELETE',
				url: `https://leadtime.app/api/public/billing/invoices/${invoiceId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'markAsPaid') {
		const invoiceId = this.getNodeParameter('invoiceId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: `https://leadtime.app/api/public/billing/invoices/${invoiceId}/mark-as-paid`,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'markAsUnpaid') {
		const invoiceId = this.getNodeParameter('invoiceId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: `https://leadtime.app/api/public/billing/invoices/${invoiceId}/mark-as-unpaid`,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'markAsSent') {
		const invoiceId = this.getNodeParameter('invoiceId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: `https://leadtime.app/api/public/billing/invoices/${invoiceId}/mark-as-sent`,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'markFirstReminderAsSent') {
		const invoiceId = this.getNodeParameter('invoiceId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: `https://leadtime.app/api/public/billing/invoices/${invoiceId}/mark-first-reminder-as-sent`,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'markSecondReminderAsSent') {
		const invoiceId = this.getNodeParameter('invoiceId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: `https://leadtime.app/api/public/billing/invoices/${invoiceId}/mark-second-reminder-as-sent`,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'getInvoiceContacts') {
		// Only execute once, not for each input item
		if (i === 0) {
			const projectId = this.getNodeParameter('projectId', 0) as string;

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: `https://leadtime.app/api/public/billing/invoices/invoiceContacts/${projectId}`,
					headers: { 'Accept': 'application/json' },
				},
			);
			const items = Array.isArray(response) ? response : [response];
			returnData.push(...items.map((item: any) => ({ json: item })));
		}
	}

	if (operation === 'setInvoiceContact') {
		const invoiceId = this.getNodeParameter('invoiceId', i) as string;
		const contactId = this.getNodeParameter('contactId', i, '') as string;

		const body: IDataObject = {
			id: invoiceId,
		};

		if (contactId) {
			body.contactId = contactId;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: 'https://leadtime.app/api/public/billing/invoices/setInvoiceContactId',
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'sendInvoice') {
		const invoiceId = this.getNodeParameter('invoiceId', i) as string;

		const body: IDataObject = {
			id: invoiceId,
		};

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: 'https://leadtime.app/api/public/billing/invoices/sendInvoice',
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'getInvoiceSettings') {
		const invoiceId = this.getNodeParameter('invoiceId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/billing/invoices/${invoiceId}/settings`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'updateInvoiceSettings') {
		const invoiceId = this.getNodeParameter('invoiceId', i) as string;
		const invoiceDueDays = this.getNodeParameter('invoiceDueDays', i, undefined) as number | undefined;
		const enableInvoiceReminderFee = this.getNodeParameter('enableInvoiceReminderFee', i, undefined) as boolean | undefined;
		const invoiceReminderFee = this.getNodeParameter('invoiceReminderFee', i, undefined) as number | undefined;
		const enableInvoiceInterest = this.getNodeParameter('enableInvoiceInterest', i, undefined) as boolean | undefined;
		const baseInvoiceInterest = this.getNodeParameter('baseInvoiceInterest', i, undefined) as number | undefined;
		const invoiceInterest = this.getNodeParameter('invoiceInterest', i, undefined) as number | undefined;
		const invoiceLanguage = this.getNodeParameter('invoiceLanguage', i, '') as string;

		const body: IDataObject = {};

		if (invoiceDueDays !== undefined) body.invoiceDueDays = invoiceDueDays;
		if (enableInvoiceReminderFee !== undefined) body.enableInvoiceReminderFee = enableInvoiceReminderFee;
		if (invoiceReminderFee !== undefined) body.invoiceReminderFee = invoiceReminderFee;
		if (enableInvoiceInterest !== undefined) body.enableInvoiceInterest = enableInvoiceInterest;
		if (baseInvoiceInterest !== undefined) body.baseInvoiceInterest = baseInvoiceInterest;
		if (invoiceInterest !== undefined) body.invoiceInterest = invoiceInterest;
		if (invoiceLanguage) body.invoiceLanguage = invoiceLanguage;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'PATCH',
				url: `https://leadtime.app/api/public/billing/invoices/${invoiceId}/settings`,
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'getInvoiceFileUrl') {
		const invoiceId = this.getNodeParameter('invoiceId', i) as string;
		const fileType = this.getNodeParameter('fileType', i) as string;
		const documentType = this.getNodeParameter('documentType', i) as string;

		const qs: IDataObject = {
			fileType,
			documentType,
		};

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/billing/invoices/${invoiceId}/file-url`,
				qs,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Insight
// ----------------------------------
if (resource === 'insight') {
	
	if (operation === 'getProjectChart') {
		const projectIdsStr = this.getNodeParameter('projectIds', i) as string;
		const model = this.getNodeParameter('model', i) as string;
		const period = this.getNodeParameter('period', i) as string;
		const startDate = this.getNodeParameter('startDate', i, '') as string;
		const endDate = this.getNodeParameter('endDate', i, '') as string;
		const breakdown = this.getNodeParameter('breakdown', i, '') as string;
		const viewStyle = this.getNodeParameter('viewStyle', i, '') as string;
		const displayStyle = this.getNodeParameter('displayStyle', i, '') as string;

		const projectIds = projectIdsStr.split(',').map(id => id.trim()).filter(id => id !== '');

		const qs: IDataObject = {
			projectIds,
			model,
			period,
		};

		if (startDate) qs.startDate = startDate;
		if (endDate) qs.endDate = endDate;
		if (breakdown) qs.breakdown = breakdown;
		if (viewStyle) qs.viewStyle = viewStyle;
		if (displayStyle) qs.displayStyle = displayStyle;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: 'https://leadtime.app/api/public/insights/project-chart',
				qs,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'getStaffChart') {
		const staffIdsStr = this.getNodeParameter('staffIds', i) as string;
		const model = this.getNodeParameter('model', i) as string;
		const period = this.getNodeParameter('period', i) as string;
		const breakdown = this.getNodeParameter('breakdown', i) as string;
		const startDate = this.getNodeParameter('startDate', i, '') as string;
		const endDate = this.getNodeParameter('endDate', i, '') as string;

		const staffIds = staffIdsStr.split(',').map(id => id.trim()).filter(id => id !== '');

		const qs: IDataObject = {
			staffIds,
			model,
			period,
			breakdown,
		};

		if (startDate) qs.startDate = startDate;
		if (endDate) qs.endDate = endDate;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: 'https://leadtime.app/api/public/insights/staff-chart',
				qs,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'getTurnoverChart') {
		const projectIdsStr = this.getNodeParameter('projectIds', i) as string;
		const model = this.getNodeParameter('model', i) as string;
		const breakdown = this.getNodeParameter('breakdown', i) as string;
		const startDate = this.getNodeParameter('startDate', i, '') as string;
		const endDate = this.getNodeParameter('endDate', i, '') as string;
		const includeTrend = this.getNodeParameter('includeTrend', i, false) as boolean;

		const projectIds = projectIdsStr.split(',').map(id => id.trim()).filter(id => id !== '');

		const qs: IDataObject = {
			projectIds,
			model,
			breakdown,
		};

		if (startDate) qs.startDate = startDate;
		if (endDate) qs.endDate = endDate;
		if (includeTrend) qs.includeTrend = true;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: 'https://leadtime.app/api/public/insights/turnover-chart',
				qs,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'getGoalChart') {
		const staffIdsStr = this.getNodeParameter('staffIds', i) as string;
		const timeFrame = this.getNodeParameter('timeFrame', i) as string;
		const groupUsers = this.getNodeParameter('groupUsers', i, '') as string;

		const staffIds = staffIdsStr.split(',').map(id => id.trim()).filter(id => id !== '');

		const qs: IDataObject = {
			staffIds,
			timeFrame,
		};

		if (groupUsers) qs.groupUsers = groupUsers;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: 'https://leadtime.app/api/public/insights/goal-chart',
				qs,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'getWorkloadChart') {
		const projectIdsStr = this.getNodeParameter('projectIds', i) as string;
		const model = this.getNodeParameter('model', i) as string;
		const breakdownBy = this.getNodeParameter('breakdownBy', i, '') as string;

		const projectIds = projectIdsStr.split(',').map(id => id.trim()).filter(id => id !== '');

		const qs: IDataObject = {
			projectIds,
			model,
		};

		if (model === 'OVER_TIME') {
			const startDate = this.getNodeParameter('startDate', i) as string;
			const endDate = this.getNodeParameter('endDate', i) as string;
			const periods = this.getNodeParameter('periods', i) as string;
			
			qs.startDate = startDate;
			qs.endDate = endDate;
			qs.periods = periods;
		}

		if (breakdownBy) qs.breakdownBy = breakdownBy;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: 'https://leadtime.app/api/public/insights/workload-chart',
				qs,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Journal
// ----------------------------------
if (resource === 'journal') {
	
	if (operation === 'getJournal') {
		const returnAll = this.getNodeParameter('returnAll', i);
		const page = this.getNodeParameter('page', i, 1) as number;
		const pageSize = this.getNodeParameter('pageSize', i, 50) as number;

		const qs: IDataObject = {
			page,
			pageSize,
		};

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: 'https://leadtime.app/api/public/account/journal',
				qs,
				headers: { 'Accept': 'application/json' },
			},
		);

		const items = (response as any).items || (Array.isArray(response) ? response : [response]);
		
		if (returnAll) {
			returnData.push(...items.map((item: any) => ({ json: item })));
		} else {
			const limit = this.getNodeParameter('limit', i) as number;
			returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
		}
	}

	if (operation === 'createJournal') {
		const body = this.getNodeParameter('body', i) as string;
		const mood = this.getNodeParameter('mood', i, 'Neutral') as string;
		const reminder = this.getNodeParameter('reminder', i, '') as string;

		const requestBody: IDataObject = {
			body,
		};

		if (mood) {
			requestBody.mood = mood;
		}

		if (reminder) {
			requestBody.reminder = reminder;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: 'https://leadtime.app/api/public/account/journal',
				body: requestBody,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'updateJournal') {
		const journalId = this.getNodeParameter('journalId', i) as string;
		const body = this.getNodeParameter('body', i) as string;
		const mood = this.getNodeParameter('mood', i, 'Neutral') as string;
		const reminder = this.getNodeParameter('reminder', i, '') as string;

		const requestBody: IDataObject = {
			id: journalId,
			body,
		};

		if (mood) {
			requestBody.mood = mood;
		}

		if (reminder) {
			requestBody.reminder = reminder;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'PUT',
				url: 'https://leadtime.app/api/public/account/journal',
				body: requestBody,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'patchJournal') {
		const journalId = this.getNodeParameter('journalId', i) as string;
		const body = this.getNodeParameter('body', i, '') as string;
		const mood = this.getNodeParameter('mood', i, '') as string;
		const reminder = this.getNodeParameter('reminder', i, '') as string;

		const requestBody: IDataObject = {};

		if (body) {
			requestBody.body = body;
		}

		if (mood) {
			requestBody.mood = mood;
		}

		if (reminder) {
			requestBody.reminder = reminder;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'PATCH',
				url: `https://leadtime.app/api/public/account/journal/${journalId}`,
				body: requestBody,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'deleteJournal') {
		const journalId = this.getNodeParameter('journalId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'DELETE',
				url: `https://leadtime.app/api/public/account/journal/${journalId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Notification
// ----------------------------------
if (resource === 'notification') {
	
	if (operation === 'getNotifications') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const unreadOnly = this.getNodeParameter('unreadOnly', 0, false) as boolean;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (unreadOnly) {
				qs.unreadOnly = true;
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/account/notifications',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}
}

// ----------------------------------
//         Organization
// ----------------------------------
if (resource === 'organization') {
	
	if (operation === 'getOrganizations') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;
			const organizationType = this.getNodeParameter('organizationType', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			if (organizationType) {
				const filters = JSON.stringify([{
					type: 'set',
					fieldName: 'type',
					value: { comparison: 'in', value: [organizationType] },
				}]);
				qs.filters = filters;
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/organizations',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}

	if (operation === 'getOrganization') {
		const organizationId = this.getNodeParameter('organizationId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/organizations/${organizationId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'createOrganization' || operation === 'updateOrganization') {
		const name = this.getNodeParameter('name', i) as string;
		const type = this.getNodeParameter('type', i) as string;
		const color = this.getNodeParameter('color', i) as string;
		const additionalFields = this.getNodeParameter('additionalFields', i) as IDataObject;
		const contactFields = this.getNodeParameter('contactFields', i) as IDataObject;
		const legalFields = this.getNodeParameter('legalFields', i) as IDataObject;
		const invoiceSettings = this.getNodeParameter('invoiceSettings', i) as IDataObject;
		const documentSettings = this.getNodeParameter('documentSettings', i) as IDataObject;

		const body: IDataObject = {
			name,
			type,
			color,
		};

		// Additional fields
		if (additionalFields.shortName) body.shortName = additionalFields.shortName;
		if (additionalFields.icon) body.icon = additionalFields.icon;
		if (additionalFields.legalForm) body.legalForm = additionalFields.legalForm;
		if (additionalFields.shortDescription) body.shortDescription = additionalFields.shortDescription;
		if (additionalFields.startOfCollaboration) body.startOfCollaboration = additionalFields.startOfCollaboration;
		if (additionalFields.logoId) body.logoId = additionalFields.logoId;

		// Contact fields
		if (contactFields.addressStreet) body.addressStreet = contactFields.addressStreet;
		if (contactFields.addressHouseNumber) body.addressHouseNumber = contactFields.addressHouseNumber;
		if (contactFields.addressZip) body.addressZip = contactFields.addressZip;
		if (contactFields.addressCity) body.addressCity = contactFields.addressCity;
		if (contactFields.addressCountry) body.addressCountry = contactFields.addressCountry;
		if (contactFields.phoneNumber) body.phoneNumber = contactFields.phoneNumber;
		if (contactFields.faxNumber) body.faxNumber = contactFields.faxNumber;
		if (contactFields.email) body.email = contactFields.email;
		if (contactFields.website) body.website = contactFields.website;

		// Legal fields
		if (legalFields.taxNumber) body.taxNumber = legalFields.taxNumber;
		if (legalFields.registrationNumber) body.registrationNumber = legalFields.registrationNumber;
		if (legalFields.registrationCourt) body.registrationCourt = legalFields.registrationCourt;

		// Invoice settings
		if (invoiceSettings.hourRate !== undefined) body.hourRate = invoiceSettings.hourRate;
		if (invoiceSettings.invoiceDueDays !== undefined) body.invoiceDueDays = invoiceSettings.invoiceDueDays;
		if (typeof invoiceSettings.enableInvoiceReminderFee === 'boolean') body.enableInvoiceReminderFee = invoiceSettings.enableInvoiceReminderFee;
		if (invoiceSettings.invoiceReminderFee !== undefined) body.invoiceReminderFee = invoiceSettings.invoiceReminderFee;
		if (typeof invoiceSettings.enableInvoiceInterest === 'boolean') body.enableInvoiceInterest = invoiceSettings.enableInvoiceInterest;
		if (invoiceSettings.baseInvoiceInterest !== undefined) body.baseInvoiceInterest = invoiceSettings.baseInvoiceInterest;
		if (invoiceSettings.invoiceInterest !== undefined) body.invoiceInterest = invoiceSettings.invoiceInterest;
		if (invoiceSettings.invoiceLanguage) body.invoiceLanguage = invoiceSettings.invoiceLanguage;

		// Document settings
		if (typeof documentSettings.projectDocumentEnableToc === 'boolean') body.projectDocumentEnableToc = documentSettings.projectDocumentEnableToc;
		if (typeof documentSettings.projectDocumentTitlePage === 'boolean') body.projectDocumentTitlePage = documentSettings.projectDocumentTitlePage;
		if (documentSettings.projectDocumentHeadingStyle) body.projectDocumentHeadingStyle = documentSettings.projectDocumentHeadingStyle;
		if (documentSettings.projectDocumentDefaultContactUserId) body.projectDocumentDefaultContactUserId = documentSettings.projectDocumentDefaultContactUserId;

		if (operation === 'createOrganization') {
			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'POST',
					url: 'https://leadtime.app/api/public/organizations',
					body,
					headers: {
						'Accept': 'application/json',
						'Content-Type': 'application/json',
					},
				},
			);
			returnData.push({ json: response as IDataObject });
		} else {
			const organizationId = this.getNodeParameter('organizationId', i) as string;
			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'PUT',
					url: `https://leadtime.app/api/public/organizations/${organizationId}`,
					body,
					headers: {
						'Accept': 'application/json',
						'Content-Type': 'application/json',
					},
				},
			);
			returnData.push({ json: response as IDataObject });
		}
	}

	if (operation === 'patchOrganization') {
		const organizationId = this.getNodeParameter('organizationId', i) as string;
		const updateFields = this.getNodeParameter('updateFields', i) as IDataObject;

		const body: IDataObject = {};

		// Build body from updateFields - only set fields
		if (updateFields.name) body.name = updateFields.name;
		if (updateFields.type) body.type = updateFields.type;
		if (updateFields.color) body.color = updateFields.color;
		if (updateFields.shortName) body.shortName = updateFields.shortName;
		if (updateFields.icon) body.icon = updateFields.icon;
		if (updateFields.legalForm) body.legalForm = updateFields.legalForm;
		if (updateFields.shortDescription) body.shortDescription = updateFields.shortDescription;
		if (updateFields.startOfCollaboration) body.startOfCollaboration = updateFields.startOfCollaboration;
		if (updateFields.logoId) body.logoId = updateFields.logoId;
		if (updateFields.addressStreet) body.addressStreet = updateFields.addressStreet;
		if (updateFields.addressHouseNumber) body.addressHouseNumber = updateFields.addressHouseNumber;
		if (updateFields.addressZip) body.addressZip = updateFields.addressZip;
		if (updateFields.addressCity) body.addressCity = updateFields.addressCity;
		if (updateFields.addressCountry) body.addressCountry = updateFields.addressCountry;
		if (updateFields.phoneNumber) body.phoneNumber = updateFields.phoneNumber;
		if (updateFields.faxNumber) body.faxNumber = updateFields.faxNumber;
		if (updateFields.email) body.email = updateFields.email;
		if (updateFields.website) body.website = updateFields.website;
		if (updateFields.taxNumber) body.taxNumber = updateFields.taxNumber;
		if (updateFields.registrationNumber) body.registrationNumber = updateFields.registrationNumber;
		if (updateFields.registrationCourt) body.registrationCourt = updateFields.registrationCourt;
		if (updateFields.hourRate !== undefined) body.hourRate = updateFields.hourRate;
		if (updateFields.invoiceDueDays !== undefined) body.invoiceDueDays = updateFields.invoiceDueDays;
		if (typeof updateFields.enableInvoiceReminderFee === 'boolean') body.enableInvoiceReminderFee = updateFields.enableInvoiceReminderFee;
		if (updateFields.invoiceReminderFee !== undefined) body.invoiceReminderFee = updateFields.invoiceReminderFee;
		if (typeof updateFields.enableInvoiceInterest === 'boolean') body.enableInvoiceInterest = updateFields.enableInvoiceInterest;
		if (updateFields.baseInvoiceInterest !== undefined) body.baseInvoiceInterest = updateFields.baseInvoiceInterest;
		if (updateFields.invoiceInterest !== undefined) body.invoiceInterest = updateFields.invoiceInterest;
		if (updateFields.invoiceLanguage) body.invoiceLanguage = updateFields.invoiceLanguage;
		if (typeof updateFields.projectDocumentEnableToc === 'boolean') body.projectDocumentEnableToc = updateFields.projectDocumentEnableToc;
		if (typeof updateFields.projectDocumentTitlePage === 'boolean') body.projectDocumentTitlePage = updateFields.projectDocumentTitlePage;
		if (updateFields.projectDocumentHeadingStyle) body.projectDocumentHeadingStyle = updateFields.projectDocumentHeadingStyle;
		if (updateFields.projectDocumentDefaultContactUserId) body.projectDocumentDefaultContactUserId = updateFields.projectDocumentDefaultContactUserId;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'PATCH',
				url: `https://leadtime.app/api/public/organizations/${organizationId}`,
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'deleteOrganization') {
		const organizationId = this.getNodeParameter('organizationId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'DELETE',
				url: `https://leadtime.app/api/public/organizations/${organizationId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Organization Member
// ----------------------------------
if (resource === 'organizationMember') {
	
	if (operation === 'getOrganizationMembers') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;
			const organizationId = this.getNodeParameter('organizationId', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			if (organizationId) {
				const filters = JSON.stringify([{
					type: 'string',
					fieldName: 'organizationId',
					value: { comparison: 'equal', value: organizationId },
				}]);
				qs.filters = filters;
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/organizations/members',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}

	if (operation === 'getOrganizationMember') {
		const memberId = this.getNodeParameter('memberId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/organizations/members/${memberId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'createOrganizationMember') {
		const organizationId = this.getNodeParameter('organizationId', i) as string;
		const firstName = this.getNodeParameter('firstName', i) as string;
		const lastName = this.getNodeParameter('lastName', i) as string;
		const email = this.getNodeParameter('email', i) as string;
		const roleId = this.getNodeParameter('roleId', i) as string;
		const basicFields = this.getNodeParameter('basicFields', i) as IDataObject;
		const contactFields = this.getNodeParameter('contactFields', i) as IDataObject;
		const personalityFields = this.getNodeParameter('personalityFields', i) as IDataObject;

		const body: IDataObject = {
			organizationId,
			firstName,
			lastName,
			email,
			roleId,
		};

		// Basic fields
		if (typeof basicFields.isActive === 'boolean') body.isActive = basicFields.isActive;
		if (typeof basicFields.canLogin === 'boolean') body.canLogin = basicFields.canLogin;
		if (basicFields.position) body.position = basicFields.position;
		if (basicFields.title) body.title = basicFields.title;
		if (basicFields.degree) body.degree = basicFields.degree;
		if (basicFields.gender) body.gender = basicFields.gender;
		if (basicFields.birthDate) body.birthDate = basicFields.birthDate;
		if (basicFields.avatarId) body.avatarId = basicFields.avatarId;

		// Contact fields
		if (contactFields.addressStreet) body.addressStreet = contactFields.addressStreet;
		if (contactFields.addressHouseNumber) body.addressHouseNumber = contactFields.addressHouseNumber;
		if (contactFields.addressZip) body.addressZip = contactFields.addressZip;
		if (contactFields.addressCity) body.addressCity = contactFields.addressCity;
		if (contactFields.addressCountry) body.addressCountry = contactFields.addressCountry;
		if (contactFields.phone) body.phone = contactFields.phone;
		if (contactFields.socialNetworkLink) body.socialNetworkLink = contactFields.socialNetworkLink;

		// Personality fields
		if (personalityFields.influenceLevel) body.influenceLevel = personalityFields.influenceLevel;
		if (personalityFields.attitudeLevel) body.attitudeLevel = personalityFields.attitudeLevel;
		if (personalityFields.personalityType) body.personalityType = personalityFields.personalityType;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: 'https://leadtime.app/api/public/organizations/members',
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'updateOrganizationMember') {
		const memberId = this.getNodeParameter('memberId', i) as string;
		const updateFields = this.getNodeParameter('updateFields', i) as IDataObject;

		const body: IDataObject = {};

		// Only set provided fields
		if (updateFields.firstName) body.firstName = updateFields.firstName;
		if (updateFields.lastName) body.lastName = updateFields.lastName;
		if (updateFields.email) body.email = updateFields.email;
		if (updateFields.roleId) body.roleId = updateFields.roleId;
		if (typeof updateFields.isActive === 'boolean') body.isActive = updateFields.isActive;
		if (typeof updateFields.canLogin === 'boolean') body.canLogin = updateFields.canLogin;
		if (updateFields.position) body.position = updateFields.position;
		if (updateFields.title) body.title = updateFields.title;
		if (updateFields.degree) body.degree = updateFields.degree;
		if (updateFields.gender) body.gender = updateFields.gender;
		if (updateFields.birthDate) body.birthDate = updateFields.birthDate;
		if (updateFields.avatarId) body.avatarId = updateFields.avatarId;
		if (updateFields.addressStreet) body.addressStreet = updateFields.addressStreet;
		if (updateFields.addressHouseNumber) body.addressHouseNumber = updateFields.addressHouseNumber;
		if (updateFields.addressZip) body.addressZip = updateFields.addressZip;
		if (updateFields.addressCity) body.addressCity = updateFields.addressCity;
		if (updateFields.addressCountry) body.addressCountry = updateFields.addressCountry;
		if (updateFields.phone) body.phone = updateFields.phone;
		if (updateFields.socialNetworkLink) body.socialNetworkLink = updateFields.socialNetworkLink;
		if (updateFields.influenceLevel) body.influenceLevel = updateFields.influenceLevel;
		if (updateFields.attitudeLevel) body.attitudeLevel = updateFields.attitudeLevel;
		if (updateFields.personalityType) body.personalityType = updateFields.personalityType;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'PATCH',
				url: `https://leadtime.app/api/public/organizations/members/${memberId}`,
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'deleteOrganizationMember') {
		const memberId = this.getNodeParameter('memberId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'DELETE',
				url: `https://leadtime.app/api/public/organizations/members/${memberId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Organization Member Journal
// ----------------------------------
if (resource === 'organizationMemberJournal') {
	
	if (operation === 'getMemberJournalEntries') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const memberId = this.getNodeParameter('memberId', 0, '') as string;
			const mood = this.getNodeParameter('mood', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			const filterArray: any[] = [];
			if (memberId) {
				filterArray.push({
					type: 'string',
					fieldName: 'memberId',
					value: { comparison: 'equal', value: memberId },
				});
			}
			if (mood) {
				filterArray.push({
					type: 'set',
					fieldName: 'mood',
					value: { comparison: 'in', value: [mood] },
				});
			}
			if (filterArray.length > 0) {
				qs.filters = JSON.stringify(filterArray);
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/organizations/members/journal',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}

	if (operation === 'getMemberJournalEntry') {
		const journalEntryId = this.getNodeParameter('journalEntryId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/organizations/members/journal/${journalEntryId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'createMemberJournalEntry') {
		const memberId = this.getNodeParameter('memberId', i) as string;
		const body = this.getNodeParameter('body', i) as string;
		const mood = this.getNodeParameter('mood', i, 'Neutral') as string;
		const reminder = this.getNodeParameter('reminder', i, '') as string;

		const requestBody: IDataObject = {
			memberId,
			body,
			mood,
		};

		if (reminder) {
			requestBody.reminder = reminder;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: 'https://leadtime.app/api/public/organizations/members/journal',
				body: requestBody,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'updateMemberJournalEntry') {
		const journalEntryId = this.getNodeParameter('journalEntryId', i) as string;
		const updateFields = this.getNodeParameter('updateFields', i) as IDataObject;

		const body: IDataObject = {};

		if (updateFields.memberId) body.memberId = updateFields.memberId;
		if (updateFields.body) body.body = updateFields.body;
		if (updateFields.mood) body.mood = updateFields.mood;
		if (updateFields.reminder !== undefined) {
			body.reminder = updateFields.reminder || null;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'PATCH',
				url: `https://leadtime.app/api/public/organizations/members/journal/${journalEntryId}`,
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'deleteMemberJournalEntry') {
		const journalEntryId = this.getNodeParameter('journalEntryId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'DELETE',
				url: `https://leadtime.app/api/public/organizations/members/journal/${journalEntryId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Overtime
// ----------------------------------
if (resource === 'overtime') {
	
	if (operation === 'getOvertimeStats') {
		// Only execute once, not for each input item
		if (i === 0) {
			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/account/overtime/stats',
					headers: { 'Accept': 'application/json' },
				},
			);
			returnData.push({ json: response as IDataObject });
		}
	}

	if (operation === 'getOvertimeCompensationHistory') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/account/overtime/compensation-history',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}
}

// ----------------------------------
//         Potential Invoice
// ----------------------------------
if (resource === 'potentialInvoice') {
	
	if (operation === 'getPotentialInvoices') {
		// Only execute once, not for each input item
		if (i === 0) {
			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/billing/potential-invoices',
					headers: { 'Accept': 'application/json' },
				},
			);
			const items = Array.isArray(response) ? response : [response];
			returnData.push(...items.map((item: any) => ({ json: item })));
		}
	}

	if (operation === 'getPotentialInvoice') {
		const potentialInvoiceId = this.getNodeParameter('potentialInvoiceId', i) as string;
		const encodedId = encodeURIComponent(potentialInvoiceId);

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/billing/potential-invoices/${encodedId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'updatePotentialInvoice') {
		const potentialInvoiceId = this.getNodeParameter('potentialInvoiceId', i) as string;
		const billedFrom = this.getNodeParameter('billedFrom', i, '') as string;
		const billedTo = this.getNodeParameter('billedTo', i, '') as string;
		const contactId = this.getNodeParameter('contactId', i, undefined) as string | undefined;

		const encodedId = encodeURIComponent(potentialInvoiceId);
		const body: IDataObject = {};

		if (billedFrom) {
			body.billedFrom = billedFrom;
		}

		if (billedTo) {
			body.billedTo = billedTo;
		}

		if (contactId !== undefined) {
			body.contactId = contactId || null;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'PATCH',
				url: `https://leadtime.app/api/public/billing/potential-invoices/${encodedId}`,
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Project
// ----------------------------------
if (resource === 'project') {
	
	if (operation === 'getProjects') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;
			const projectType = this.getNodeParameter('projectType', 0, '') as string;
			const valueGroup = this.getNodeParameter('valueGroup', 0, '') as string;
			const isArchived = this.getNodeParameter('isArchived', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			const filterArray: any[] = [];
			
			if (projectType) {
				filterArray.push({
					type: 'set',
					fieldName: 'type',
					value: { comparison: 'in', value: [projectType] },
				});
			}

			if (valueGroup) {
				filterArray.push({
					type: 'set',
					fieldName: 'valueGroup',
					value: { comparison: 'in', value: [valueGroup] },
				});
			}

			if (isArchived !== '') {
				filterArray.push({
					type: 'boolean',
					fieldName: 'isArchived',
					value: { comparison: 'equal', value: isArchived === 'true' },
				});
			}

			if (filterArray.length > 0) {
				qs.filters = JSON.stringify(filterArray);
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/projects',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}

	if (operation === 'getProject') {
		const projectId = this.getNodeParameter('projectId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/projects/${projectId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'createProject') {
		const name = this.getNodeParameter('name', i) as string;
		const type = this.getNodeParameter('type', i) as string;
		const valueGroup = this.getNodeParameter('valueGroup', i) as string;
		const categoryId = this.getNodeParameter('categoryId', i) as string;
		const statusId = this.getNodeParameter('statusId', i) as string;
		const classificationFields = this.getNodeParameter('classificationFields', i) as IDataObject;
		const detailsFields = this.getNodeParameter('detailsFields', i) as IDataObject;
		const responsibilityFields = this.getNodeParameter('responsibilityFields', i) as IDataObject;
		const teamFields = this.getNodeParameter('teamFields', i) as IDataObject;
		const configFields = this.getNodeParameter('configFields', i) as IDataObject;

		const body: IDataObject = {
			name,
			type,
			valueGroup,
			categoryId,
			statusId,
		};

		// Classification fields
		if (classificationFields.phaseId) body.phaseId = classificationFields.phaseId;
		if (classificationFields.organizationId !== undefined) {
			body.organizationId = classificationFields.organizationId || null;
		}

		// Details fields
		if (detailsFields.description) body.description = detailsFields.description;
		if (detailsFields.icon) body.icon = detailsFields.icon;
		if (typeof detailsFields.guestAccess === 'boolean') body.guestAccess = detailsFields.guestAccess;
		if (detailsFields.deadline) body.deadline = detailsFields.deadline;

		// Responsibility fields
		if (responsibilityFields.defaultAccountableId) body.defaultAccountableId = responsibilityFields.defaultAccountableId;
		if (responsibilityFields.responsibleId) body.responsibleId = responsibilityFields.responsibleId;

		// Team fields (arrays)
		if (teamFields.users) {
			body.users = String(teamFields.users).split(',').map(id => id.trim()).filter(id => id);
		}
		if (teamFields.teams) {
			body.teams = String(teamFields.teams).split(',').map(id => id.trim()).filter(id => id);
		}

		// Config fields (arrays)
		if (configFields.taskTypes) {
			body.taskTypes = String(configFields.taskTypes).split(',').map(id => id.trim()).filter(id => id);
		}
		if (configFields.activities) {
			body.activities = String(configFields.activities).split(',').map(id => id.trim()).filter(id => id);
		}
		if (configFields.tags) {
			body.tags = String(configFields.tags).split(',').map(tag => tag.trim()).filter(tag => tag);
		}
		if (typeof configFields.enableExpressQuotations === 'boolean') {
			body.enableExpressQuotations = configFields.enableExpressQuotations;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: 'https://leadtime.app/api/public/projects',
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'updateProject') {
		const projectId = this.getNodeParameter('projectId', i) as string;
		const updateFields = this.getNodeParameter('updateFields', i) as IDataObject;

		const body: IDataObject = {};

		// Only set provided fields
		if (updateFields.name) body.name = updateFields.name;
		if (updateFields.type) body.type = updateFields.type;
		if (updateFields.valueGroup) body.valueGroup = updateFields.valueGroup;
		if (updateFields.categoryId) body.categoryId = updateFields.categoryId;
		if (updateFields.statusId) body.statusId = updateFields.statusId;
		if (updateFields.phaseId) body.phaseId = updateFields.phaseId;
		if (updateFields.organizationId !== undefined) {
			body.organizationId = updateFields.organizationId || null;
		}
		if (updateFields.description) body.description = updateFields.description;
		if (updateFields.icon) body.icon = updateFields.icon;
		if (typeof updateFields.guestAccess === 'boolean') body.guestAccess = updateFields.guestAccess;
		if (updateFields.deadline) body.deadline = updateFields.deadline;
		if (updateFields.defaultAccountableId) body.defaultAccountableId = updateFields.defaultAccountableId;
		if (updateFields.responsibleId) body.responsibleId = updateFields.responsibleId;

		// Arrays (replace completely)
		if (updateFields.users) {
			body.users = String(updateFields.users).split(',').map(id => id.trim()).filter(id => id);
		}
		if (updateFields.teams) {
			body.teams = String(updateFields.teams).split(',').map(id => id.trim()).filter(id => id);
		}
		if (updateFields.taskTypes) {
			body.taskTypes = String(updateFields.taskTypes).split(',').map(id => id.trim()).filter(id => id);
		}
		if (updateFields.activities) {
			body.activities = String(updateFields.activities).split(',').map(id => id.trim()).filter(id => id);
		}
		if (updateFields.tags) {
			body.tags = String(updateFields.tags).split(',').map(tag => tag.trim()).filter(tag => tag);
		}
		if (typeof updateFields.enableExpressQuotations === 'boolean') {
			body.enableExpressQuotations = updateFields.enableExpressQuotations;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'PATCH',
				url: `https://leadtime.app/api/public/projects/${projectId}`,
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'deleteProject') {
		const projectId = this.getNodeParameter('projectId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'DELETE',
				url: `https://leadtime.app/api/public/projects/${projectId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'getProjectCategories') {
		// Only execute once, not for each input item
		if (i === 0) {
			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/projects/categories',
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = Array.isArray(response) ? response : [response];
			returnData.push(...items.map((item: any) => ({ json: item })));
		}
	}

	if (operation === 'getProjectStatuses') {
		// Only execute once, not for each input item
		if (i === 0) {
			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/projects/statuses',
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = Array.isArray(response) ? response : [response];
			returnData.push(...items.map((item: any) => ({ json: item })));
		}
	}

	if (operation === 'getProjectPhases') {
		// Only execute once, not for each input item
		if (i === 0) {
			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/projects/phases',
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = Array.isArray(response) ? response : [response];
			returnData.push(...items.map((item: any) => ({ json: item })));
		}
	}
}

// ----------------------------------
//         Project Documentation
// ----------------------------------
if (resource === 'projectDocumentation') {
	
	if (operation === 'getProjectDocumentation') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;
			const projectId = this.getNodeParameter('projectId', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			if (projectId) {
				const filterArray = [{
					type: 'set',
					fieldName: 'projectId',
					value: { comparison: 'in', value: [projectId] },
				}];
				qs.filters = JSON.stringify(filterArray);
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/projects/documentation',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}

	if (operation === 'getProjectDocumentationArticle') {
		const documentationId = this.getNodeParameter('documentationId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/projects/documentation/${documentationId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Project Journal
// ----------------------------------
if (resource === 'projectJournal') {
	
	if (operation === 'getProjectJournalEntries') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const projectId = this.getNodeParameter('projectId', 0, '') as string;
			const mood = this.getNodeParameter('mood', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			const filterArray: any[] = [];
			if (projectId) {
				filterArray.push({
					type: 'set',
					fieldName: 'projectId',
					value: { comparison: 'in', value: [projectId] },
				});
			}
			if (mood) {
				filterArray.push({
					type: 'set',
					fieldName: 'mood',
					value: { comparison: 'in', value: [mood] },
				});
			}
			if (filterArray.length > 0) {
				qs.filters = JSON.stringify(filterArray);
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/projects/journal',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}

	if (operation === 'getProjectJournalEntry') {
		const journalEntryId = this.getNodeParameter('journalEntryId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/projects/journal/${journalEntryId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'createProjectJournalEntry') {
		const projectId = this.getNodeParameter('projectId', i) as string;
		const body = this.getNodeParameter('body', i) as string;
		const mood = this.getNodeParameter('mood', i, 'Neutral') as string;
		const reminder = this.getNodeParameter('reminder', i, '') as string;

		const requestBody: IDataObject = {
			projectId,
			body,
			mood,
		};

		if (reminder) {
			requestBody.reminder = reminder;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: 'https://leadtime.app/api/public/projects/journal',
				body: requestBody,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);
		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Project Upload
// ----------------------------------
if (resource === 'projectUpload') {
	
	if (operation === 'getProjectUploads') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;
			const projectId = this.getNodeParameter('projectId', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			if (projectId) {
				const filterArray = [{
					type: 'set',
					fieldName: 'projectId',
					value: { comparison: 'in', value: [projectId] },
				}];
				qs.filters = JSON.stringify(filterArray);
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/projects/uploads',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}

	if (operation === 'getProjectUpload') {
		const uploadId = this.getNodeParameter('uploadId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/projects/uploads/${uploadId}`,
				headers: { 'Accept': 'application/json' },
			},
		);
		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Project Document
// ----------------------------------
if (resource === 'projectDocument') {
	
	if (operation === 'getProjectDocuments') {
		// Only execute once, not for each input item
		if (i === 0) {
			const projectId = this.getNodeParameter('projectId', 0) as string;
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;
			const documentType = this.getNodeParameter('documentType', 0, '') as string;
			const documentStatus = this.getNodeParameter('documentStatus', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			const filterArray: any[] = [];
			if (documentType) {
				filterArray.push({
					type: 'set',
					fieldName: 'type',
					value: { comparison: 'in', value: [documentType] },
				});
			}
			if (documentStatus) {
				filterArray.push({
					type: 'set',
					fieldName: 'status',
					value: { comparison: 'in', value: [documentStatus] },
				});
			}
			if (filterArray.length > 0) {
				qs.filters = JSON.stringify(filterArray);
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: `https://leadtime.app/api/public/projects/${projectId}/documents`,
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}
}

// ----------------------------------
//         Sales
// ----------------------------------
if (resource === 'sales') {
	
	if (operation === 'getSalesEstimates') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;
			const estimateType = this.getNodeParameter('estimateType', 0, '') as string;
			const estimateStatus = this.getNodeParameter('estimateStatus', 0, '') as string;
			const organizationId = this.getNodeParameter('organizationId', 0, '') as string;
			const projectId = this.getNodeParameter('projectId', 0, '') as string;
			const fieldsToReturn = this.getNodeParameter('fieldsToReturn', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			if (fieldsToReturn) {
				qs.fieldsToReturn = fieldsToReturn;
			}

			const filterArray: any[] = [];

			if (estimateType) {
				filterArray.push({
					type: 'string',
					fieldName: 'type',
					value: { comparison: 'equal', value: estimateType },
				});
			}

			if (estimateStatus) {
				filterArray.push({
					type: 'string',
					fieldName: 'status',
					value: { comparison: 'equal', value: estimateStatus },
				});
			}

			if (organizationId) {
				filterArray.push({
					type: 'string',
					fieldName: 'organizationId',
					value: { comparison: 'equal', value: organizationId },
				});
			}

			if (projectId) {
				filterArray.push({
					type: 'string',
					fieldName: 'projectId',
					value: { comparison: 'equal', value: projectId },
				});
			}

			if (filterArray.length > 0) {
				qs.filters = JSON.stringify(filterArray);
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/sales/estimates/grid',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}

	if (operation === 'getSalesOpportunities') {
		// Only execute once, not for each input item
		if (i === 0) {
			const returnAll = this.getNodeParameter('returnAll', 0);
			const page = this.getNodeParameter('page', 0, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', 0, 50) as number;
			const quickSearch = this.getNodeParameter('quickSearch', 0, '') as string;
			const organizationId = this.getNodeParameter('organizationId', 0, '') as string;
			const phaseId = this.getNodeParameter('phaseId', 0, '') as string;
			const statusId = this.getNodeParameter('statusId', 0, '') as string;
			const fieldsToReturn = this.getNodeParameter('fieldsToReturn', 0, '') as string;

			const qs: IDataObject = {
				page,
				pageSize,
			};

			if (quickSearch) {
				qs.quickSearch = quickSearch;
			}

			if (fieldsToReturn) {
				qs.fieldsToReturn = fieldsToReturn;
			}

			const filterArray: any[] = [];

			if (organizationId) {
				filterArray.push({
					type: 'string',
					fieldName: 'organizationId',
					value: { comparison: 'equal', value: organizationId },
				});
			}

			if (phaseId) {
				filterArray.push({
					type: 'string',
					fieldName: 'phaseId',
					value: { comparison: 'equal', value: phaseId },
				});
			}

			if (statusId) {
				filterArray.push({
					type: 'string',
					fieldName: 'statusId',
					value: { comparison: 'equal', value: statusId },
				});
			}

			if (filterArray.length > 0) {
				qs.filters = JSON.stringify(filterArray);
			}

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/sales/opportunities',
					qs,
					headers: { 'Accept': 'application/json' },
				},
			);

			const items = (response as any).items || (Array.isArray(response) ? response : [response]);
			
			if (returnAll) {
				returnData.push(...items.map((item: any) => ({ json: item })));
			} else {
				const limit = this.getNodeParameter('limit', 0) as number;
				returnData.push(...items.slice(0, limit).map((item: any) => ({ json: item })));
			}
		}
	}
}

	// ----------------------------------
	//         Task
	// ----------------------------------
			if (resource === 'task') {
					// ----------------------------------
					//         Task: Create
					// ----------------------------------
				if (operation === 'create') {
					const title = this.getNodeParameter('title', i) as string;
					const projectId = this.getNodeParameter('projectId', i) as string;
					const typeId = this.getNodeParameter('typeId', i) as string;
					const statusId = this.getNodeParameter('statusId', i) as string;
					const priority = this.getNodeParameter('priority', i) as string;
					const description = this.getNodeParameter('description', i) as string;
					const summary = this.getNodeParameter('summary', i) as string;
				const estimatedTimeHours = this.getNodeParameter('estimatedTime', i) as number;
				const guestAccess = this.getNodeParameter('guestAccess', i) as boolean;
				const assignedToId = this.getNodeParameter('assignedToId', i, '') as string;
				const additionalFields = this.getNodeParameter('additionalFields', i) as IDataObject;

			const body: IDataObject = {
				title,
				projectId,
				typeId,
				statusId,
				priority,
				description,
				summary,
				estimatedTime: estimatedTimeHours * 60 || 60, // Convert hours to minutes, minimum 1 hour
				guestAccess: guestAccess ?? false,
			};

			// Only add assignedToId if set
			if (assignedToId && assignedToId !== '') {
				body.assignedToId = assignedToId;
			}

				// Only add accountableId if set
				const accountableId = additionalFields.accountableId as string;
				if (accountableId && accountableId !== '') {
					body.accountableId = accountableId;
				}

				// Add other additional fields (deadline, icon, isChangeRequest)
				if (additionalFields.deadline) {
					body.deadline = additionalFields.deadline;
				}
				if (additionalFields.icon) {
					body.icon = additionalFields.icon;
				}
				if (additionalFields.isChangeRequest !== undefined) {
					body.isChangeRequest = additionalFields.isChangeRequest;
				}

					const responseData = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'POST',
							url: 'https://leadtime.app/api/public/tasks',
							body,
							headers: {
								'Content-Type': 'application/json',
								'Accept': 'application/json',
							},
						},
					);

						returnData.push({ json: responseData as IDataObject });
					}

					// ----------------------------------
					//         Task: Get
					// ----------------------------------
					if (operation === 'get') {
						const taskId = this.getNodeParameter('taskId', i) as string;

					const responseData = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: `https://leadtime.app/api/public/tasks/${taskId}`,
							headers: {
								'Accept': 'application/json',
							},
						},
					);

						returnData.push({ json: responseData as IDataObject });
					}

					// ----------------------------------
				//         Task: Get Many
				// ----------------------------------
				if (operation === 'getMany') {
					const projectId = this.getNodeParameter('projectId', i) as string;
					const returnAll = this.getNodeParameter('returnAll', i);
					const limit = returnAll ? 500 : (this.getNodeParameter('limit', i) as number);

					// Use bigPicture endpoint - returns all tasks grouped by type
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/tasks/bigPicture',
							qs: { projectId },
							headers: {
								'Accept': 'application/json',
							},
						},
					);

					// bigPicture returns { groups: [{ items: [...tasks] }], stats: {...} }
					// Flatten all tasks from all groups
					const groups = (response as IDataObject).groups as IDataObject[] || [];
					let allTasks: IDataObject[] = [];

					for (const group of groups) {
						const items = (group.items as IDataObject[]) || [];
						allTasks.push(...items);
					}

					// Apply limit if not returnAll
					if (!returnAll && allTasks.length > limit) {
						allTasks = allTasks.slice(0, limit);
					}

					allTasks.forEach((task) => returnData.push({ json: task }));
				}

					// ----------------------------------
				//         Task: Update
				// ----------------------------------
				if (operation === 'update') {
					const taskId = this.getNodeParameter('taskId', i) as string;
					const updateFields = this.getNodeParameter('updateFields', i) as IDataObject;

					// Build body - only send fields that are set
					const body: IDataObject = {};

					if (updateFields.title) body.title = updateFields.title;
					if (updateFields.typeId) body.typeId = updateFields.typeId;
					if (updateFields.statusId) body.statusId = updateFields.statusId;
					if (updateFields.priority) body.priority = updateFields.priority;
					if (updateFields.description) body.description = updateFields.description;
					if (updateFields.summary) body.summary = updateFields.summary;

					// Convert hours to minutes for estimatedTime
					if (updateFields.estimatedTime) {
						body.estimatedTime = (updateFields.estimatedTime as number) * 60;
					}

					if (typeof updateFields.guestAccess === 'boolean') {
						body.guestAccess = updateFields.guestAccess;
					}

					// Only add user IDs if set
					if (updateFields.assignedToId && updateFields.assignedToId !== '') {
						body.assignedToId = updateFields.assignedToId;
					}
					if (updateFields.accountableId && updateFields.accountableId !== '') {
						body.accountableId = updateFields.accountableId;
					}

					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'PATCH',
							url: `https://leadtime.app/api/public/tasks/${taskId}`,
							body,
							headers: {
								'Accept': 'application/json',
								'Content-Type': 'application/json',
							},
						},
					);

				returnData.push({ json: response as IDataObject });
			}

			// ----------------------------------
			//         Task: Delete
			// ----------------------------------
			if (operation === 'delete') {
				const taskId = this.getNodeParameter('taskId', i) as string;

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'DELETE',
						url: `https://leadtime.app/api/public/tasks/${taskId}`,
						headers: {
							'Accept': 'application/json',
						},
					},
				);

				returnData.push({ json: response as IDataObject });
			}

			// ----------------------------------
			//         Task: Get Custom Fields
			// ----------------------------------
			if (operation === 'getCustomFields') {
				// Only execute once, not for each input item
				if (i === 0) {
					const response = await this.helpers.httpRequestWithAuthentication.call(
						this,
						'leadtimeApi',
						{
							method: 'GET',
							url: 'https://leadtime.app/api/public/tasks/custom-fields',
							headers: {
								'Accept': 'application/json',
							},
						},
					);

			const items = Array.isArray(response) ? response : [response];
			returnData.push(...items.map((item: any) => ({ json: item })));
		}
	}

	// ----------------------------------
	//         Task: Create Many (Bulk)
	// ----------------------------------
	if (operation === 'createMany') {
		const tasksJsonString = this.getNodeParameter('tasksJson', i) as string;
		let tasks: IDataObject[];

		try {
			tasks = JSON.parse(tasksJsonString);
			if (!Array.isArray(tasks)) {
				throw new Error('Tasks must be a JSON array');
			}
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : String(error);
			throw new Error(`Invalid JSON format: ${errorMessage}`);
		}

		// Convert estimatedTime from hours to minutes for all tasks
		const processedTasks = tasks.map((task) => {
			const processedTask = { ...task };
			if (processedTask.estimatedTime) {
				processedTask.estimatedTime = (processedTask.estimatedTime as number) * 60;
			}
			return processedTask;
		});

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: 'https://leadtime.app/api/public/tasks/bulk',
				body: processedTasks,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);

		const items = Array.isArray(response) ? response : [response];
		returnData.push(...items.map((item: any) => ({ json: item })));
	}

	// ----------------------------------
	//         Task: Update Many (Bulk)
	// ----------------------------------
	if (operation === 'updateMany') {
		const tasksJsonString = this.getNodeParameter('tasksJson', i) as string;
		let tasks: IDataObject[];

		try {
			tasks = JSON.parse(tasksJsonString);
			if (!Array.isArray(tasks)) {
				throw new Error('Tasks must be a JSON array');
			}
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : String(error);
			throw new Error(`Invalid JSON format: ${errorMessage}`);
		}

		// Convert estimatedTime from hours to minutes if present
		const processedTasks = tasks.map((task) => {
			const processedTask = { ...task };
			if (processedTask.estimatedTime) {
				processedTask.estimatedTime = (processedTask.estimatedTime as number) * 60;
			}
			return processedTask;
		});

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'PATCH',
				url: 'https://leadtime.app/api/public/tasks/bulk',
				body: processedTasks,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);

		const items = Array.isArray(response) ? response : [response];
		returnData.push(...items.map((item: any) => ({ json: item })));
	}
}

// ----------------------------------
//         Task Comment
// ----------------------------------
		if (resource === 'taskComment') {
		if (operation === 'create') {
			const taskIdentifier = this.getNodeParameter('taskIdentifier', i) as string;
			const comment = this.getNodeParameter('comment', i) as string;
			const statusId = this.getNodeParameter('statusId', i, '') as string;
			const additionalOptions = this.getNodeParameter('additionalOptions', i) as IDataObject;

			const body: IDataObject = {
				comment,
			};

			// Optional: Status ändern
			if (statusId && statusId !== '') {
				body.statusId = statusId;
			}

				// Optional: Assignee ändern
				if (additionalOptions.assignedToId && additionalOptions.assignedToId !== '') {
					body.assignedToId = additionalOptions.assignedToId;
				}

				// Optional: Guest Access
				if (typeof additionalOptions.guestAccess === 'boolean') {
					body.guestAccess = additionalOptions.guestAccess;
				}

				// Optional: Time Booking
				if (additionalOptions.timeBookingHours && Number(additionalOptions.timeBookingHours) > 0) {
					body.timeBooking = {
						hours: additionalOptions.timeBookingHours,
					};
					if (additionalOptions.timeBookingActivityId) {
						(body.timeBooking as IDataObject).activityId = additionalOptions.timeBookingActivityId;
					}
				}

				// Optional: Send Email
				if (additionalOptions.sendHelpdeskTo && String(additionalOptions.sendHelpdeskTo).trim() !== '') {
					const emails = String(additionalOptions.sendHelpdeskTo)
						.split(',')
						.map((e) => e.trim())
						.filter((e) => e !== '');
					if (emails.length > 0) {
						body.sendHelpdeskTo = emails;
					}
				}

				const response = await this.helpers.httpRequestWithAuthentication.call(
					this,
					'leadtimeApi',
					{
						method: 'POST',
						url: `https://leadtime.app/api/public/tasks/${taskIdentifier}/comments`,
						body,
						headers: {
							'Accept': 'application/json',
							'Content-Type': 'application/json',
						},
					},
				);

		returnData.push({ json: response as IDataObject });
	}

	// ----------------------------------
	//         Task Comment: Get Many
	//--------------------------------
	if (operation === 'getMany') {
		const taskId = this.getNodeParameter('taskId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/tasks/${taskId}/comments`,
				headers: {
					'Accept': 'application/json',
				},
			},
		);

		const items = Array.isArray(response) ? response : [response];
		returnData.push(...items.map((item: any) => ({ json: item })));
	}

	// ----------------------------------
	//         Task Comment: Update
	// ----------------------------------
		if (operation === 'update') {
			const taskId = this.getNodeParameter('taskId', i) as string;
			const commentId = this.getNodeParameter('commentId', i) as string;
			const comment = this.getNodeParameter('comment', i) as string;

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'PATCH',
					url: `https://leadtime.app/api/public/tasks/${taskId}/comments/${commentId}`,
					body: { comment },
					headers: {
						'Accept': 'application/json',
						'Content-Type': 'application/json',
					},
				},
			);

			returnData.push({ json: response as IDataObject });
		}

		// ----------------------------------
		//         Task Comment: Delete
		// ----------------------------------
		if (operation === 'delete') {
			const taskId = this.getNodeParameter('taskId', i) as string;
			const commentId = this.getNodeParameter('commentId', i) as string;

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'DELETE',
					url: `https://leadtime.app/api/public/tasks/${taskId}/comments/${commentId}`,
					headers: {
						'Accept': 'application/json',
					},
				},
			);

			returnData.push({ json: response as IDataObject });
		}
	}

	// ----------------------------------
	//         Task Subtask
	// ----------------------------------
	if (resource === 'taskSubtask') {
		if (operation === 'add') {
			const parentTaskId = this.getNodeParameter('parentTaskId', i) as string;
			const subtaskId = this.getNodeParameter('subtaskId', i) as string;

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'POST',
					url: `https://leadtime.app/api/public/tasks/${parentTaskId}/subtasks`,
					body: { subtaskId },
					headers: {
						'Accept': 'application/json',
						'Content-Type': 'application/json',
					},
				},
			);

			returnData.push({ json: response as IDataObject });
		}

		if (operation === 'remove') {
			const parentTaskId = this.getNodeParameter('parentTaskId', i) as string;
			const subtaskId = this.getNodeParameter('subtaskId', i) as string;

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'DELETE',
					url: `https://leadtime.app/api/public/tasks/${parentTaskId}/subtasks/${subtaskId}`,
					headers: {
						'Accept': 'application/json',
					},
				},
			);

		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Task Stack
// ----------------------------------
if (resource === 'taskStack') {
	if (operation === 'get') {
		const userId = this.getNodeParameter('userId', i) as string;
		const today = this.getNodeParameter('today', i) as string;

		// Format date to YYYY-MM-DD
		const formattedDate = today.split('T')[0];

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: 'https://leadtime.app/api/public/tasks/stack',
				qs: { userId, today: formattedDate },
				headers: {
					'Accept': 'application/json',
				},
			},
		);

		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Task Pipeline
// ----------------------------------
if (resource === 'taskPipeline') {
	if (operation === 'get') {
		const dateStart = this.getNodeParameter('dateStart', i) as string;
		const dateEnd = this.getNodeParameter('dateEnd', i) as string;
		const usersFilterType = this.getNodeParameter('usersFilter', i) as string;
		const withReality = this.getNodeParameter('withReality', i) as boolean;

		let usersFilter = usersFilterType;
		if (usersFilterType === 'team') {
			const teamId = this.getNodeParameter('teamId', i) as string;
			usersFilter = `team:${teamId}`;
		}

		const qs: IDataObject = {
			dateStart: dateStart.split('T')[0],
			dateEnd: dateEnd.split('T')[0],
			usersFilter,
		};

		if (withReality) {
			qs.withReality = true;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: 'https://leadtime.app/api/public/tasks/pipeline',
				qs,
				headers: {
					'Accept': 'application/json',
				},
			},
		);

		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'toggleStatus') {
		const dateStart = this.getNodeParameter('dateStart', i) as string;
		const dateEnd = this.getNodeParameter('dateEnd', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: 'https://leadtime.app/api/public/tasks/pipeline/status',
				body: {
					dateStart: dateStart.split('T')[0],
					dateEnd: dateEnd.split('T')[0],
				},
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);

		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Task Pipeline Item
// ----------------------------------
if (resource === 'taskPipelineItem') {
	if (operation === 'create') {
		const taskId = this.getNodeParameter('taskId', i) as string;
		const userId = this.getNodeParameter('userId', i) as string;
		const date = this.getNodeParameter('date', i) as string;
		const timeStart = this.getNodeParameter('timeStart', i) as number;
		const timeEnd = this.getNodeParameter('timeEnd', i) as number;

		const formattedDate = date.split('T')[0] + 'T00:00:00Z';

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: 'https://leadtime.app/api/public/tasks/pipeline/items',
				body: {
					taskId,
					userId,
					dateStart: formattedDate,
					dateEnd: formattedDate,
					timeStart,
					timeEnd,
				},
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);

		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'update') {
		const itemId = this.getNodeParameter('itemId', i) as string;
		const updateFields = this.getNodeParameter('updateFields', i) as IDataObject;

		const body: IDataObject = {};

		if (updateFields.taskId) {
			body.taskId = updateFields.taskId;
		}
		if (updateFields.userId) {
			body.userId = updateFields.userId;
		}
		if (updateFields.date) {
			const formattedDate = (updateFields.date as string).split('T')[0] + 'T00:00:00Z';
			body.dateStart = formattedDate;
			body.dateEnd = formattedDate;
		}
		if (updateFields.timeStart !== undefined) {
			body.timeStart = updateFields.timeStart;
		}
		if (updateFields.timeEnd !== undefined) {
			body.timeEnd = updateFields.timeEnd;
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'PATCH',
				url: `https://leadtime.app/api/public/tasks/pipeline/items/${itemId}`,
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);

		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'delete') {
		const itemId = this.getNodeParameter('itemId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'DELETE',
				url: `https://leadtime.app/api/public/tasks/pipeline/items/${itemId}`,
				headers: {
					'Accept': 'application/json',
				},
			},
		);

		returnData.push({ json: response as IDataObject });
	}
}

// ----------------------------------
//         Task Product
// ----------------------------------
if (resource === 'taskProduct') {
	if (operation === 'importProduct') {
		const taskId = this.getNodeParameter('taskId', i) as string;
		const productId = this.getNodeParameter('productId', i) as string;
		const quantity = this.getNodeParameter('quantity', i) as number;
		const additionalOptions = this.getNodeParameter('additionalOptions', i) as IDataObject;

		const body: IDataObject = {
			productId,
			quantity,
			options: [],
			customPrices: {},
		};

		if (additionalOptions.activeVariantId) {
			body.activeVariantId = additionalOptions.activeVariantId;
		}
		if (additionalOptions.activeFromType) {
			body.activeFromType = additionalOptions.activeFromType;
		}
		if (additionalOptions.activeFromFixedDate) {
			body.activeFromFixedDate = (additionalOptions.activeFromFixedDate as string).split('T')[0];
		}

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: `https://leadtime.app/api/public/tasks/${taskId}/products`,
				body,
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);

	returnData.push({ json: response as IDataObject });
}
}

// ----------------------------------
//         Team
// ----------------------------------
if (resource === 'team') {
	if (operation === 'getMany') {
		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: 'https://leadtime.app/api/public/teams',
				headers: {
					'Accept': 'application/json',
				},
			},
		) as IDataObject[];

		// Response is already an array of teams
		for (const team of response) {
			returnData.push({ json: team });
		}
	}

	if (operation === 'get') {
		const teamId = this.getNodeParameter('teamId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: `https://leadtime.app/api/public/teams/${teamId}`,
				headers: {
					'Accept': 'application/json',
				},
			},
		);

		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'create') {
		const name = this.getNodeParameter('name', i) as string;
		const icon = this.getNodeParameter('icon', i) as string;
		const users = this.getNodeParameter('users', i) as string[];

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'POST',
				url: 'https://leadtime.app/api/public/teams',
				body: {
					name,
					icon,
					users,
				},
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json',
				},
			},
		);

		returnData.push({ json: response as IDataObject });
	}

	if (operation === 'delete') {
		const teamId = this.getNodeParameter('teamId', i) as string;

		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'DELETE',
				url: `https://leadtime.app/api/public/teams/${teamId}`,
				headers: {
					'Accept': 'application/json',
				},
			},
		);

	returnData.push({ json: response as IDataObject });
}
}

// ----------------------------------
//         Timetable
// ----------------------------------
if (resource === 'timetable') {
if (operation === 'get') {
	const dateStart = this.getNodeParameter('dateStart', i) as string;
	const dateEnd = this.getNodeParameter('dateEnd', i) as string;
	const usersFilterType = this.getNodeParameter('usersFilter', i) as string;

	let usersFilter = usersFilterType;
	if (usersFilterType === 'team') {
		const teamId = this.getNodeParameter('teamId', i) as string;
		usersFilter = `team:${teamId}`;
	}

	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadtimeApi',
		{
			method: 'GET',
			url: 'https://leadtime.app/api/public/time/timetable',
			qs: {
				dateStart: dateStart.split('T')[0],
				dateEnd: dateEnd.split('T')[0],
				usersFilter,
			},
			headers: {
				'Accept': 'application/json',
			},
		},
	);

	returnData.push({ json: response as IDataObject });
}
}

// ----------------------------------
//         Time Booking
// ----------------------------------
if (resource === 'timeBooking') {
if (operation === 'getMany') {
	const returnAll = this.getNodeParameter('returnAll', i) as boolean;
	const filters = this.getNodeParameter('filters', i) as IDataObject;

	const qs: IDataObject = {
		page: 1,
		pageSize: returnAll ? 100 : (this.getNodeParameter('limit', i) as number),
	};

	if (filters.quickSearch) {
		qs.quickSearch = filters.quickSearch;
	}

	// Build filters array
	const filterArray: IDataObject[] = [];

	if (filters.dateFrom || filters.dateTo) {
		const dateFilter: IDataObject = {
			type: 'date',
			fieldName: 'date',
			value: {},
		};
		if (filters.dateFrom && filters.dateTo) {
			(dateFilter.value as IDataObject).comparison = 'between';
			(dateFilter.value as IDataObject).value = [
				(filters.dateFrom as string).split('T')[0],
				(filters.dateTo as string).split('T')[0],
			];
		} else if (filters.dateFrom) {
			(dateFilter.value as IDataObject).comparison = '>=';
			(dateFilter.value as IDataObject).value = (filters.dateFrom as string).split('T')[0];
		} else if (filters.dateTo) {
			(dateFilter.value as IDataObject).comparison = '<=';
			(dateFilter.value as IDataObject).value = (filters.dateTo as string).split('T')[0];
		}
		filterArray.push(dateFilter);
	}

	if (filters.projectId) {
		filterArray.push({
			type: 'set',
			fieldName: 'projectId',
			value: {
				comparison: 'in',
				value: [filters.projectId],
			},
		});
	}

	if (filters.userId) {
		filterArray.push({
			type: 'set',
			fieldName: 'userId',
			value: {
				comparison: 'in',
				value: [filters.userId],
			},
		});
	}

	if (filterArray.length > 0) {
		qs.filters = JSON.stringify(filterArray);
	}

	if (returnAll) {
		// Pagination loop
		const allItems: IDataObject[] = [];
		let page = 1;
		let hasMore = true;

		while (hasMore) {
			qs.page = page;
			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/timebookings/timeGrid',
					qs,
					headers: {
						'Accept': 'application/json',
					},
				},
			) as IDataObject;

			const items = (response.items as IDataObject[]) || [];
			allItems.push(...items);
			hasMore = items.length === qs.pageSize;
			page++;
		}

		for (const item of allItems) {
			returnData.push({ json: item });
		}
	} else {
		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: 'https://leadtime.app/api/public/timebookings/timeGrid',
				qs,
				headers: {
					'Accept': 'application/json',
				},
			},
		) as IDataObject;

		const items = (response.items as IDataObject[]) || [];
		for (const item of items) {
			returnData.push({ json: item });
		}
	}
}

if (operation === 'create') {
	const type = this.getNodeParameter('type', i) as string;
	const activityId = this.getNodeParameter('activityId', i) as string;
	const hours = this.getNodeParameter('hours', i) as number;
	const date = this.getNodeParameter('date', i) as string;
	const comment = this.getNodeParameter('comment', i) as string;

	const body: IDataObject = {
		type,
		activityId,
		hours,
		date: date.split('T')[0],
	};

	if (type === 'task') {
		body.id = this.getNodeParameter('taskId', i) as string;
	} else {
		body.projectId = this.getNodeParameter('projectId', i) as string;
	}

	if (comment) {
		body.comment = comment;
	}

	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadtimeApi',
		{
			method: 'POST',
			url: 'https://leadtime.app/api/public/timebookings',
			body,
			headers: {
				'Accept': 'application/json',
				'Content-Type': 'application/json',
			},
		},
	);

	returnData.push({ json: response as IDataObject });
}

if (operation === 'update') {
	const timeBookingId = this.getNodeParameter('timeBookingId', i) as string;
	const updateFields = this.getNodeParameter('updateFields', i) as IDataObject;

	const body: IDataObject = {};

	if (updateFields.type) {
		body.type = updateFields.type;
	}
	if (updateFields.taskId) {
		body.id = updateFields.taskId;
	}
	if (updateFields.projectId) {
		body.projectId = updateFields.projectId;
	}
	if (updateFields.activityId) {
		body.activityId = updateFields.activityId;
	}
	if (updateFields.hours !== undefined) {
		body.hours = updateFields.hours;
	}
	if (updateFields.date) {
		body.date = (updateFields.date as string).split('T')[0];
	}
	if (updateFields.comment !== undefined) {
		body.comment = updateFields.comment;
	}

	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadtimeApi',
		{
			method: 'PATCH',
			url: `https://leadtime.app/api/public/timebookings/${timeBookingId}`,
			body,
			headers: {
				'Accept': 'application/json',
				'Content-Type': 'application/json',
			},
		},
	);

	returnData.push({ json: response as IDataObject });
}

if (operation === 'delete') {
	const timeBookingId = this.getNodeParameter('timeBookingId', i) as string;

	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadtimeApi',
		{
			method: 'DELETE',
			url: `https://leadtime.app/api/public/timebookings/${timeBookingId}`,
			headers: {
				'Accept': 'application/json',
			},
		},
	);

	returnData.push({ json: response as IDataObject });
}
}

// ----------------------------------
//         Vacation
// ----------------------------------
if (resource === 'vacation') {
if (operation === 'getPending') {
	const teamId = this.getNodeParameter('teamId', i) as string;

	const qs: IDataObject = {};
	if (teamId) {
		qs.teamId = teamId;
	}

	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadtimeApi',
		{
			method: 'GET',
			url: 'https://leadtime.app/api/public/vacations/pending',
			qs,
			headers: {
				'Accept': 'application/json',
			},
		},
	) as IDataObject[];

	// Response is already an array
	for (const vacation of response) {
		returnData.push({ json: vacation });
	}
}

if (operation === 'getUpcoming') {
	const teamId = this.getNodeParameter('teamId', i) as string;

	const qs: IDataObject = {};
	if (teamId) {
		qs.teamId = teamId;
	}

	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadtimeApi',
		{
			method: 'GET',
			url: 'https://leadtime.app/api/public/vacations/upcoming',
			qs,
			headers: {
				'Accept': 'application/json',
			},
		},
	) as IDataObject[];

	// Response is already an array
	for (const vacation of response) {
		returnData.push({ json: vacation });
	}
}

if (operation === 'approve') {
	const vacationId = this.getNodeParameter('vacationId', i) as string;

	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadtimeApi',
		{
			method: 'POST',
			url: `https://leadtime.app/api/public/vacations/${vacationId}/approve`,
			headers: {
				'Accept': 'application/json',
			},
		},
	);

	returnData.push({ json: response as IDataObject });
}

if (operation === 'decline') {
	const vacationId = this.getNodeParameter('vacationId', i) as string;
	const reason = this.getNodeParameter('reason', i) as string;

	const body: IDataObject = {};
	if (reason) {
		body.reason = reason;
	}

	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadtimeApi',
		{
			method: 'POST',
			url: `https://leadtime.app/api/public/vacations/${vacationId}/decline`,
			body,
			headers: {
				'Accept': 'application/json',
				'Content-Type': 'application/json',
			},
		},
	);

	returnData.push({ json: response as IDataObject });
}

if (operation === 'getHistory') {
	const returnAll = this.getNodeParameter('returnAll', i) as boolean;
	const filters = this.getNodeParameter('filters', i) as IDataObject;

	const qs: IDataObject = {
		page: 1,
		pageSize: returnAll ? 100 : (this.getNodeParameter('limit', i) as number),
	};

	if (filters.teamId) {
		qs.teamId = filters.teamId;
	}

	// Build filters array
	const filterArray: IDataObject[] = [];

	if (filters.status && (filters.status as string[]).length > 0) {
		filterArray.push({
			type: 'set',
			fieldName: 'status',
			value: {
				comparison: 'in',
				value: filters.status,
			},
		});
	}

	if (filters.dateFrom) {
		filterArray.push({
			type: 'date',
			fieldName: 'dateFrom',
			value: {
				comparison: '>=',
				value: (filters.dateFrom as string).split('T')[0],
			},
		});
	}

	if (filters.dateTo) {
		filterArray.push({
			type: 'date',
			fieldName: 'dateTo',
			value: {
				comparison: '<=',
				value: (filters.dateTo as string).split('T')[0],
			},
		});
	}

	if (filterArray.length > 0) {
		qs.filters = JSON.stringify(filterArray);
	}

	if (returnAll) {
		// Pagination loop
		const allItems: IDataObject[] = [];
		let page = 1;
		let hasMore = true;

		while (hasMore) {
			qs.page = page;
			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'leadtimeApi',
				{
					method: 'GET',
					url: 'https://leadtime.app/api/public/vacations/history',
					qs,
					headers: {
						'Accept': 'application/json',
					},
				},
			) as IDataObject;

			const items = (response.items as IDataObject[]) || [];
			allItems.push(...items);
			hasMore = items.length === qs.pageSize;
			page++;
		}

		for (const item of allItems) {
			returnData.push({ json: item });
		}
	} else {
		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			'leadtimeApi',
			{
				method: 'GET',
				url: 'https://leadtime.app/api/public/vacations/history',
				qs,
				headers: {
					'Accept': 'application/json',
				},
			},
		) as IDataObject;

		const items = (response.items as IDataObject[]) || [];
		for (const item of items) {
			returnData.push({ json: item });
		}
	}
}
}

// ----------------------------------
//         Workspace
// ----------------------------------
if (resource === 'workspace') {
if (operation === 'getDetails') {
	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadtimeApi',
		{
			method: 'GET',
			url: 'https://leadtime.app/api/public/workspace/details',
			headers: {
				'Accept': 'application/json',
			},
		},
	);

	returnData.push({ json: response as IDataObject });
}

if (operation === 'uploadFile') {
	const binaryPropertyName = this.getNodeParameter('binaryPropertyName', i) as string;
	const fileType = this.getNodeParameter('fileType', i) as string;

	const binaryData = this.helpers.assertBinaryData(i, binaryPropertyName);
	const buffer = await this.helpers.getBinaryDataBuffer(i, binaryPropertyName);

	// Create form data using n8n's request helper
	const formData: IDataObject = {
		file: {
			value: buffer,
			options: {
				filename: binaryData.fileName || 'file',
				contentType: binaryData.mimeType,
			},
		},
	};

	if (fileType) {
		formData.type = fileType;
	}

	// Use the request helper directly for multipart/form-data
	const response = await this.helpers.request({
		method: 'POST',
		uri: 'https://leadtime.app/api/public/workspace/upload',
		formData,
		headers: {
			'Authorization': `Bearer ${await this.getCredentials('leadtimeApi').then(c => c.accessToken)}`,
			'Accept': 'application/json',
		},
		json: true,
	});

	returnData.push({ json: response as IDataObject });
}

if (operation === 'listUsers') {
	const filters = this.getNodeParameter('filters', i) as IDataObject;

	const qs: IDataObject = {};

	if (filters.type) {
		qs.type = filters.type;
	}
	if (filters.includeDeleted !== undefined) {
		qs.includeDeleted = filters.includeDeleted;
	}

	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadtimeApi',
		{
			method: 'GET',
			url: 'https://leadtime.app/api/public/workspace/users',
			qs,
			headers: {
				'Accept': 'application/json',
			},
		},
	) as IDataObject[];

	// Response is an array
	for (const user of response) {
		returnData.push({ json: user });
	}
}

if (operation === 'quickSearch') {
	const term = this.getNodeParameter('term', i) as string;

	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadtimeApi',
		{
			method: 'GET',
			url: 'https://leadtime.app/api/public/workspace/quick-search',
			qs: { term },
			headers: {
				'Accept': 'application/json',
			},
		},
	) as IDataObject[];

	// Response is an array
	for (const result of response) {
		returnData.push({ json: result });
	}
}

if (operation === 'listProducts') {
	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadtimeApi',
		{
			method: 'GET',
			url: 'https://leadtime.app/api/public/workspace/product-list',
			headers: {
				'Accept': 'application/json',
			},
		},
	) as IDataObject[];

	// Response is an array
	for (const product of response) {
		returnData.push({ json: product });
	}
}

if (operation === 'listManualPositionCategories') {
	const response = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'leadtimeApi',
		{
			method: 'GET',
			url: 'https://leadtime.app/api/public/workspace/manual-position-categories',
			headers: {
				'Accept': 'application/json',
			},
		},
	) as IDataObject[];

	// Response is an array
	for (const category of response) {
		returnData.push({ json: category });
	}
}
}
} catch (error) {
				if (this.continueOnFail()) {
					const errorMessage = error instanceof Error ? error.message : String(error);
					returnData.push({
						json: {
							error: errorMessage,
						},
						pairedItem: {
							item: i,
						},
					});
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}
}

