import type { INodeProperties } from 'n8n-workflow';

export const webResourceDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					]
				}
			},
			"options": [
				{
					"name": "Site Verification Web Resource Get Token",
					"value": "Site Verification Web Resource Get Token",
					"action": "Site Verification Web Resource Get Token",
					"description": "Get a verification token for placing on a website or domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/token"
						}
					}
				},
				{
					"name": "Site Verification Web Resource List",
					"value": "Site Verification Web Resource List",
					"action": "Site Verification Web Resource List",
					"description": "Get the list of your verified websites and domains.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/webResource"
						}
					}
				},
				{
					"name": "Site Verification Web Resource Insert",
					"value": "Site Verification Web Resource Insert",
					"action": "Site Verification Web Resource Insert",
					"description": "Attempt verification of a website or domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/webResource"
						}
					}
				},
				{
					"name": "Site Verification Web Resource Delete",
					"value": "Site Verification Web Resource Delete",
					"action": "Site Verification Web Resource Delete",
					"description": "Relinquish ownership of a website or domain.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/webResource/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Site Verification Web Resource Get",
					"value": "Site Verification Web Resource Get",
					"action": "Site Verification Web Resource Get",
					"description": "Get the most current data for a website or domain.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/webResource/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Site Verification Web Resource Patch",
					"value": "Site Verification Web Resource Patch",
					"action": "Site Verification Web Resource Patch",
					"description": "Modify the list of owners for your website or domain. This method supports patch semantics.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/webResource/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Site Verification Web Resource Update",
					"value": "Site Verification Web Resource Update",
					"action": "Site Verification Web Resource Update",
					"description": "Modify the list of owners for your website or domain.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/webResource/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /token",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Get Token"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "json",
			"default": "{}",
			"description": "The site for which a verification token will be generated.",
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Get Token"
					]
				}
			}
		},
		{
			"displayName": "Verification Method",
			"name": "verificationMethod",
			"type": "string",
			"default": "",
			"description": "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
			"routing": {
				"send": {
					"property": "verificationMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Get Token"
					]
				}
			}
		},
		{
			"displayName": "GET /webResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource List"
					]
				}
			}
		},
		{
			"displayName": "POST /webResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Insert"
					]
				}
			}
		},
		{
			"displayName": "Verification Method",
			"name": "verificationMethod",
			"required": true,
			"description": "The method to use for verifying a site or domain.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "verificationMethod",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Insert"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The string used to identify this site. This value should be used in the \"id\" portion of the REST URL for the Get, Update, and Delete operations.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Insert"
					]
				}
			}
		},
		{
			"displayName": "Owners",
			"name": "owners",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The email addresses of all verified owners.",
			"routing": {
				"send": {
					"property": "owners",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Insert"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "json",
			"default": "{}",
			"description": "The address and type of a site that is verified or will be verified.",
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Insert"
					]
				}
			}
		},
		{
			"displayName": "DELETE /webResource/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Delete"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The id of a verified site or domain.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /webResource/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Get"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The id of a verified site or domain.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /webResource/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Patch"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The id of a verified site or domain.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Patch"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The string used to identify this site. This value should be used in the \"id\" portion of the REST URL for the Get, Update, and Delete operations.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Patch"
					]
				}
			}
		},
		{
			"displayName": "Owners",
			"name": "owners",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The email addresses of all verified owners.",
			"routing": {
				"send": {
					"property": "owners",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Patch"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "json",
			"default": "{}",
			"description": "The address and type of a site that is verified or will be verified.",
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Patch"
					]
				}
			}
		},
		{
			"displayName": "PUT /webResource/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The id of a verified site or domain.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The string used to identify this site. This value should be used in the \"id\" portion of the REST URL for the Get, Update, and Delete operations.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Update"
					]
				}
			}
		},
		{
			"displayName": "Owners",
			"name": "owners",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The email addresses of all verified owners.",
			"routing": {
				"send": {
					"property": "owners",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Update"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "json",
			"default": "{}",
			"description": "The address and type of a site that is verified or will be verified.",
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Web Resource"
					],
					"operation": [
						"Site Verification Web Resource Update"
					]
				}
			}
		},
];
