import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class LeadtimeApi implements ICredentialType {
	name = 'leadtimeApi';
	displayName = 'Leadtime API';
	documentationUrl = 'https://leadtime.app/api/public/docs';
	properties: INodeProperties[] = [
		{
			displayName: 'Personal Access Token',
			name: 'accessToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'Your Leadtime Personal Access Token. Create one in Leadtime → Settings → API → Personal Access Tokens. Requires at least api:read scope.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.accessToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://leadtime.app/api/public',
			url: '/workspace/quick-search',
			method: 'GET',
			qs: {
				term: 'test',
			},
		},
	};
}

