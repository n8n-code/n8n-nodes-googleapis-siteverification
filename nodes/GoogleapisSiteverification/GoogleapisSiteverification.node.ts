import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { webResourceDescription } from './resources/web-resource';

export class GoogleapisSiteverification implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Siteverification',
		name: 'N8nDevGoogleapisSiteverification',
		icon: { light: 'file:./googleapis-siteverification.png', dark: 'file:./googleapis-siteverification.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Verifies website or domain ownership with Google.',
		defaults: { name: 'Googleapis Siteverification' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisSiteverificationApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Web Resource",
					"value": "Web Resource",
					"description": ""
				}
			],
			"default": ""
		},
		...webResourceDescription
		],
	};
}
