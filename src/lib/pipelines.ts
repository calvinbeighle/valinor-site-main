import ApprovalWorkflow from "@/components/walkthrough/ApprovalWorkflow";
import ComplianceValidation from "@/components/walkthrough/ComplianceValidation";
import DatabaseUpdateCard from "@/components/walkthrough/DatabaseUpdate";
import NewNotificationCard from "@/components/walkthrough/NewNotificationReceived";
import StakeholderNotificationCard from "@/components/walkthrough/NotifyingStakeholders";
import ScanningEmailCard from "@/components/walkthrough/ScanningEmail";
import WalkthroughResume from "@/components/walkthrough/WalkthroughResume";
import WarningTrigger from "@/components/walkthrough/WarningTrigger";


export interface Pipeline {
    timeSaved: number;
    steps: Step[];
}

export interface Step {
    component: React.FC;
    props: Record<string, any>;
    duration?: number;
}

export const pipelines: Record<string, Pipeline> = {
    "Fill compliance docs from emissions data": {
        timeSaved: 120,
        steps: [
            {
                component: NewNotificationCard,
                duration: 7000,
                props: {
                    description: "Valinor has received new emissions data from your monitoring system.",
                    title: "Emissions Data Received",
                    sender: "emissions@monitoring.com",
                    content: `New emissions report attached for review.<br /><span className="text-primary font-medium">Vessel: MV Green Horizon</span><br />Period: 2025-06<br />CO₂: 1200t<br />NOₓ: 80t<br />SOₓ: 12t<br />Attachments: emissions_report_202506.pdf`
                }
            },
            {
                component: ComplianceValidation,
                duration: 7000,
                props: {
                    documentName: "Emissions Report",
                    validator: "Valinor Compliance Engine",
                    extractedData: [
                        "Vessel name and reporting period extracted",
                        "CO₂, NOₓ, SOₓ values parsed",
                        "Data cross-checked with monitoring logs"
                    ],
                    complianceRules: [
                        "All required fields present",
                        "Values within regulatory thresholds",
                        "No missing or inconsistent data"
                    ]
                }
            },
            {
                component: DatabaseUpdateCard,
                duration: 6000,
                props: {
                    recordType: "Compliance Document",
                    updatedFields: [
                        "Vessel Name",
                        "Reporting Period",
                        "CO₂ Emissions",
                        "NOₓ Emissions",
                        "SOₓ Emissions"
                    ],
                    user: "Valinor Automation System",
                    description: "Auto-filling compliance documentation with validated emissions data."
                }
            },
            {
                component: StakeholderNotificationCard,
                duration: 7000,
                props: {
                    emails: [
                        "compliance@shippingco.com",
                        "environment@shippingco.com"
                    ]
                }
            },
            {
                component: WalkthroughResume,
                duration: 3000,
                props: {
                    userRequest: "Fill compliance docs from emissions data",
                    actions: [
                        "Receive emissions data",
                        "Validate and extract required fields",
                        "Auto-fill compliance documentation",
                        "Notify compliance and environment teams"
                    ],
                    timeSavedMinutes: 120,
                }
            }
        ]
    },
    "Update SAP from vendor communication": {
        timeSaved: 60,
        steps: [
            {
                component: ScanningEmailCard,
                duration: 4000,
                props: {
                    description: "Valinor is scanning a new email from a vendor for SAP-relevant updates.",
                    title: "Vendor Communication Received",
                    sender: "vendor@supplies.com",
                    attachments: ["vendor_update_20250618.pdf"],
                    content: `Dear Team,<br /><br />Please note the updated delivery schedule for your order.<br /><span className="text-primary font-medium">Order: #A2035</span><br />New ETA: 2025-07-01<br />Quantity: 200 units<br />`
                }
            },
            {
                component: ComplianceValidation,
                duration: 6000,
                props: {
                    documentName: "Vendor Update",
                    validator: "Valinor Data Engine",
                    extractedData: [
                        "Order number and new ETA extracted",
                        "Quantity and item details parsed"
                    ],
                    complianceRules: [
                        "Order exists in SAP",
                        "No conflicting updates",
                        "All required fields present"
                    ]
                }
            },
            {
                component: DatabaseUpdateCard,
                duration: 5000,
                props: {
                    recordType: "SAP Purchase Order",
                    updatedFields: [
                        "Delivery Schedule",
                        "Quantity",
                        "ETA"
                    ],
                    user: "Valinor Automation System",
                    description: "Updating SAP with the latest vendor communication details."
                }
            },
            {
                component: StakeholderNotificationCard,
                duration: 6000,
                props: {
                    emails: [
                        "sapadmin@shippingco.com",
                        "procurement@shippingco.com"
                    ]
                }
            },
            {
                component: WalkthroughResume,
                duration: 2000,
                props: {
                    userRequest: "Update SAP from vendor communication",
                    actions: [
                        "Scan vendor email",
                        "Extract and validate update details",
                        "Update SAP purchase order",
                        "Notify SAP admin and procurement"
                    ],
                    timeSavedMinutes: 60,
                }
            }
        ]
    },
    "Process invoice approval workflow": {
        timeSaved: 150,
        steps: [
            {
                component: NewNotificationCard,
                duration: 7000,
                props: {
                    description: "Valinor has received a new invoice for approval.",
                    title: "Invoice Approval Request",
                    sender: "accounts@vendor.com",
                    attachments: ["invoice_20250618.pdf"],
                    content: `Dear Accounts,<br /><br />Please find attached invoice for your recent order.<br /><span className="text-primary font-medium">Invoice #: 2025-0618</span><br />Amount: $12,500<br />Due: 2025-07-10<br />`
                }
            },
            {
                component: ComplianceValidation,
                duration: 6000,
                props: {
                    documentName: "Invoice",
                    validator: "Valinor Finance Engine",
                    extractedData: [
                        "Invoice number and amount extracted",
                        "Due date and vendor details parsed"
                    ],
                    complianceRules: [
                        "Invoice matches purchase order",
                        "No duplicate or missing entries",
                        "All required fields present"
                    ]
                }
            },
            
            {
                component: DatabaseUpdateCard,
                duration: 5000,
                props: {
                    recordType: "Invoice Record",
                    updatedFields: [
                        "Approval Status",
                        "Payment Due Date",
                        "Amount"
                    ],
                    user: "Valinor Automation System",
                    description: "Updating invoice record with approval status and payment details."
                }
            },
            {
                component: StakeholderNotificationCard,
                duration: 6000,
                props: {
                    emails: [
                        "finance@shippingco.com",
                        "ap@shippingco.com"
                    ]
                }
            },
            {
                component: ApprovalWorkflow,
                duration: 6000,
                props: {
                    officers: [
                        "Finance Manager",
                        "Accounts Payable"
                    ]
                }
            },
            {
                component: WalkthroughResume,
                duration: 2000,
                props: {
                    userRequest: "Process invoice approval workflow",
                    actions: [
                        "Receive invoice",
                        "Validate invoice details",
                        "Route for approval",
                        "Update invoice record",
                        "Notify finance and AP teams"
                    ],
                    timeSavedMinutes: 150,
                }
            }
        ]
    },
    "Automate port call document handling": {
        timeSaved: 40,
        steps: [
            {
                component: ScanningEmailCard,
                duration: 7000,
                props: {
                    description: "Valinor has received an email from the port agent. It is currently scanning the email for vessel arrival documents and customs paperwork.",
                    title: "New Vessel Arrival Notification",
                    sender: "agent@port-authorities.com",
                    senderName: "Port Agent",
                    attachments: ["port_call_01042025.pdf", "customs_paperwork.pdf"],
                    content: `Dear Team, <br /><br /> Please find attached quote for:
                            <span className="text-primary font-medium"> 200x Brake Assembly  #A2035</span>
                            <br />Unit price: <span className="text-primary font-medium">$45.50</span>
                            <br />Delivery: 2 weeks`
                }
            },
            {
                component: ComplianceValidation,
                duration: 10000,
                props: {
                    documentName: "Port Call Document Packet",
                    validator: "Valinor Compliance Engine",
                    extractedData: [
                        "Vessel name and voyage details extracted",
                        "Cargo manifest and B/L numbers parsed",
                        "Crew list and ITP data captured",
                        "Customs forms and certificates identified",
                        "All required fields auto-filled",
                        "Signatures and approvals detected",
                    ],
                    complianceRules: [
                        "Vessel and voyage details match manifest",
                        "All required customs and port documents present",
                        "No missing or inconsistent data fields",
                        "All forms digitally signed or approved",
                        "Customs and port authority deadlines met",
                    ],
                }
            },
            {
                component: DatabaseUpdateCard,
                duration: 7000,
                props: {
                    recordType: "Port Call Record",
                    updatedFields: [
                        "B/L Numbers",
                        "ITP data",
                        "Crew List",
                        "Vessel Name",
                        "ETA",
                        "Port of Call",
                        "Customs Paperwork",
                    ],
                    user: "Valinor Automation System",

                }
            },
            {
                component: StakeholderNotificationCard,
                duration: 7000,
                props: {
                    emails: [
                        "portmaster@port-authority.com",
                        "updates@port-authority.com",
                        "admin@port-catering.com"
                    ]

                }
            },
            {
                component: WalkthroughResume,
                duration: 3000,
                props: {
                    userRequest: "Automate port call document handling",
                    actions: [
                        "Scan incoming emails for vessel arrival documents",
                        "Validate extracted data against compliance rules",
                        "Update port call records in the database",
                        "Notify relevant stakeholders via email"
                    ],
                    timeSavedMinutes: 40,
                }
            },
        ]
    },
    "Automate SDS distribution and compliance tracking": {
        timeSaved: 30,
        steps: [
            {
                component: NewNotificationCard,
                duration: 7000,
                props: {
                    description: "Valinor has received a notification from your ERP.",
                    title: "New Safety sheet available",
                    sender: "Batchmaster",
                    content: `New SDS document received for chemical handling:
                    <br/> <span className="text-primary font-medium">Chemical X - Safety Data Sheet</span>
                    <br/> <span className="text-primary font-medium">Version: 3.2</span>
                    <br/> <span className="text-primary font-medium">Expiry Date: 2025-12-31</span>
                    <br/> <span className="text-primary font-medium">Attachments: chemical_x_sds.pdf</span>`,
                }
            },
            {
                component: ComplianceValidation,
                duration: 10000,
                props: {
                    documentName: "Safety Data Sheet (SDS) Update",
                    validator: "Valinor Compliance Engine",
                    extractedData: [
                        "Material identified (CAS number, batch ID)",
                        "SDS document retrieved from supplier or database",
                        "SDS version and revision date extracted",
                        "Material master record updated in ERP",
                        "SDS attached to chemical register",
                        "Compliance entry posted in QMS",

                    ],
                    complianceRules: [
                        "Material identifier matches ERP/QMS records",
                        "SDS is the latest revision",
                        "SDS contains all required hazard and handling sections",
                        "SDS attached to material master record",
                        "Compliance entry created in tracking system",
                        "All relevant departments notified",

                    ],
                }
            },
            {
                component: DatabaseUpdateCard,
                duration: 6500,
                props: {
                    recordType: "Chemical Master Record",
                    updatedFields: [
                        "Material identifier (CAS number, batch ID)",
                        "Attached SDS document (PDF)",
                        "SDS version and revision date",
                        "Compliance entry in QMS",
                        "Distribution log (departments notified)",
                        "Acknowledgement records",
                    ],
                    user: "Valinor Automation System",
                    description: "Updating chemical register and compliance tracking with the latest SDS and distribution records."
                }
            },
            {
                component: StakeholderNotificationCard,
                duration: 7000,
                props: {
                    emails: [
                        "labmanager@pharmaco.com",
                        "safety@pharmaco.com",
                        "quality@pharmaco.com"
                    ]

                }
            },
            {
                component: ApprovalWorkflow,
                duration: 5000,
                props: {
                    officers: [
                        "Ben Angel",
                        "Sarah Johnson",
                        "Mike Thompson",
                    ]

                }
            },
            {
                component: WalkthroughResume,
                duration: 3000,
                props: {
                    userRequest: "Automate port call document handling",
                    actions: [
                        "Scan incoming emails for vessel arrival documents",
                        "Validate extracted data against compliance rules",
                        "Update port call records in the database",
                        "Notify relevant stakeholders via email"
                    ],
                    timeSavedMinutes: 40,
                }
            },
        ]
    },
    "Automate safety stock updates": {
        timeSaved: 180,
        steps: [
            {
                component: WarningTrigger,
                duration: 5000,
                props: {}
            },
            {
                component: ComplianceValidation,
                duration: 10000,
                props: {
                    documentName: "Safety Stock Update Email",
                    validator: "Valinor Compliance Engine",
                    extractedData: [
                        "Planner email detected in inventory inbox",
                        "Part numbers and new safety stock levels extracted from email/attachment",
                        "Validated part numbers against SAP master data",
                        "Parsed quantities and checked for missing or invalid values",
                        "Identified routine vs. outlier changes based on business rules"
                    ],
                    complianceRules: [
                        "All part numbers must exist in SAP",
                        "Safety stock values must be numeric and within allowed thresholds",
                        "No missing or duplicate entries in update list",
                        "Routine changes auto-applied; outliers flagged for review",
                        "Confirmation notification sent to planners and inventory team"
                    ]
                }
            },
            {
                component: DatabaseUpdateCard,
                duration: 7000,
                props: {
                    recordType: "Chemical Master Record",
                    updatedFields: [
                        "Material identifier (CAS number, batch ID) updated",
                        "Latest SDS document (PDF) attached to material record",
                        "SDS version and revision date fields updated",
                        "Compliance entry posted in QMS system",
                        "Distribution log updated with notified departments",
                        "Acknowledgement records created for recipients"
                    ],
                    user: "Valinor Automation System",
                    description: "Automatically updating the chemical register and compliance tracking: attaches the latest SDS, updates version and expiry, logs distribution to all relevant departments, and posts compliance entries in QMS. Manual data entry and distribution bottlenecks are eliminated."
                }
            },
            {
                component: StakeholderNotificationCard,
                duration: 8000,
                props: {
                    emails: [
                        "planner@automotiveco.com",
                        "inventory@automotiveco.com",
                        "supplychain@automotiveco.com",
                        "opsmanager@automotiveco.com"
                    ]

                }
            },
            {
                component: WalkthroughResume,
                duration: 3000,
                props: {
                    userRequest: "Automate port call document handling",
                    actions: [
                        "Scan incoming emails for vessel arrival documents",
                        "Validate extracted data against compliance rules",
                        "Update port call records in the database",
                        "Notify relevant stakeholders via email"
                    ],
                    timeSavedMinutes: 40,
                }
            },
        ]
    },
    "Automate sales contract extraction and planning": {
        timeSaved: 200,
        steps: [
            {
                component: ScanningEmailCard,
                duration: 5000,
                props: {
                    senderName: "Shipping Co. Broker",
                    description: "Valinor has received a sales contract email from a broker or client. It is scanning the attached contract (PDF, Word, or email body) for operational details.",
                    title: "New Sales Contract Received",
                    sender: "broker@shippingco.com",
                    attachments: ["sales_contract_20250701.pdf"],
                    content: `Dear Team,<br /><br />Please find attached the sales contract for upcoming towage operations.<br /><span className="text-primary font-medium">Vessel: MV Ocean Pioneer</span><br />Towage: 2x 6-hour slots<br />Tugboats: 2 required<br />Start: 2025-07-01 08:00<br />`
                }
            },
            {
                component: ComplianceValidation,
                duration: 8000,
                props: {
                    documentName: "Sales Contract",
                    validator: "Valinor NLP Engine",
                    extractedData: [
                        "Vessel name: MV Ocean Pioneer",
                        "Towage scope: 2x 6-hour slots",
                        "Tugboats required: 2",
                        "Start date/time: 2025-07-01 08:00"
                    ],
                    complianceRules: [
                        "All required fields present (vessel, towage, tugs, timing)",
                        "No ambiguous or inconsistent entries",
                        "Duration and tug count formats standardized"
                    ],
                }
            },
            {
                component: DatabaseUpdateCard,
                duration: 8000,
                props: {
                    recordType: "Towage Planning Sheet",
                    updatedFields: [
                        "Vessel Name",
                        "Towage Scope",
                        "Tugboats Required",
                        "Start Date/Time"
                    ],
                    user: "Valinor Automation System",
                    description: "Automatically updating the planning system with structured contract data for crew scheduling, tug allocation, and fuel planning."
                }
            },
            {
                component: StakeholderNotificationCard,
                duration: 8000,
                props: {
                    emails: [
                        "planner@shippingco.com",
                        "ops@shippingco.com",
                        "saleslead@shippingco.com"
                    ]
                }
            },
            {
                component: WalkthroughResume,
                duration: 3000,
                props: {
                    userRequest: "Automate sales contract extraction and planning",
                    actions: [
                        "Scan incoming sales contract emails",
                        "Extract and validate contract details using NLP",
                        "Update planning system with structured values",
                        "Notify stakeholders and request clarifications if needed"
                    ],
                    timeSavedMinutes: 200,
                }
            },
        ]
    },
}