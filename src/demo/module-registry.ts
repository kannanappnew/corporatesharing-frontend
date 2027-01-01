/** Central catalogue of navigable product capabilities. UI metadata only; never an authorization boundary. */
export type ModuleAvailability = "prototype" | "preview";
export type NavigationModule = { id: string; label: string; category: string; description: string; availability: ModuleAvailability };

export const navigationModules: NavigationModule[] = [
  {
    "id": "overview",
    "label": "Overview",
    "category": "Workspace",
    "description": "Manage overview within the Workspace area.",
    "availability": "prototype"
  },
  {
    "id": "bookings",
    "label": "Bookings",
    "category": "Workspace",
    "description": "Manage bookings within the Workspace area.",
    "availability": "prototype"
  },
  {
    "id": "calendar",
    "label": "Calendar",
    "category": "Workspace",
    "description": "Manage calendar within the Workspace area.",
    "availability": "prototype"
  },
  {
    "id": "locations-and-resources",
    "label": "Locations & resources",
    "category": "Workspace",
    "description": "Manage locations & resources within the Workspace area.",
    "availability": "prototype"
  },
  {
    "id": "memberships",
    "label": "Memberships",
    "category": "Workspace",
    "description": "Manage memberships within the Workspace area.",
    "availability": "prototype"
  },
  {
    "id": "people-and-access",
    "label": "People & access",
    "category": "People",
    "description": "Manage people & access within the People area.",
    "availability": "prototype"
  },
  {
    "id": "maintenance",
    "label": "Maintenance",
    "category": "Operations",
    "description": "Manage maintenance within the Operations area.",
    "availability": "prototype"
  },
  {
    "id": "amenity-reservations",
    "label": "Amenity reservations",
    "category": "Community",
    "description": "Manage amenity reservations within the Community area.",
    "availability": "prototype"
  },
  {
    "id": "move-management",
    "label": "Move management",
    "category": "Community",
    "description": "Manage move management within the Community area.",
    "availability": "prototype"
  },
  {
    "id": "community-events",
    "label": "Community events",
    "category": "Community",
    "description": "Manage community events within the Community area.",
    "availability": "prototype"
  },
  {
    "id": "procurement",
    "label": "Procurement",
    "category": "Operations",
    "description": "Manage procurement within the Operations area.",
    "availability": "prototype"
  },
  {
    "id": "finance",
    "label": "Finance",
    "category": "Finance",
    "description": "Manage finance within the Finance area.",
    "availability": "prototype"
  },
  {
    "id": "reports",
    "label": "Reports",
    "category": "Analytics",
    "description": "Manage reports within the Analytics area.",
    "availability": "prototype"
  },
  {
    "id": "organization",
    "label": "Organization",
    "category": "Administration",
    "description": "Manage organization within the Administration area.",
    "availability": "prototype"
  },
  {
    "id": "settings",
    "label": "Settings",
    "category": "Administration",
    "description": "Manage settings within the Administration area.",
    "availability": "prototype"
  },
  {
    "id": "organizations",
    "label": "Organizations",
    "category": "Platform",
    "description": "Manage organizations within the Platform area.",
    "availability": "prototype"
  },
  {
    "id": "subscriptions",
    "label": "Subscriptions",
    "category": "Platform",
    "description": "Manage subscriptions within the Platform area.",
    "availability": "prototype"
  },
  {
    "id": "platform-usage",
    "label": "Platform usage",
    "category": "Platform",
    "description": "Manage platform usage within the Platform area.",
    "availability": "prototype"
  },
  {
    "id": "support-queue",
    "label": "Support queue",
    "category": "Platform",
    "description": "Manage support queue within the Platform area.",
    "availability": "prototype"
  },
  {
    "id": "integrations",
    "label": "Integrations",
    "category": "Platform",
    "description": "Manage integrations within the Platform area.",
    "availability": "prototype"
  },
  {
    "id": "audit-log",
    "label": "Audit log",
    "category": "Platform",
    "description": "Manage audit log within the Platform area.",
    "availability": "prototype"
  },
  {
    "id": "plans-and-billing",
    "label": "Plans & billing",
    "category": "Platform",
    "description": "Manage plans & billing within the Platform area.",
    "availability": "prototype"
  },
  {
    "id": "platform-settings",
    "label": "Platform settings",
    "category": "Platform",
    "description": "Manage platform settings within the Platform area.",
    "availability": "prototype"
  },
  {
    "id": "properties-and-units",
    "label": "Properties & units",
    "category": "Property",
    "description": "Manage properties & units within the Property area.",
    "availability": "prototype"
  },
  {
    "id": "occupancy",
    "label": "Occupancy",
    "category": "Property",
    "description": "Manage occupancy within the Property area.",
    "availability": "prototype"
  },
  {
    "id": "inspections",
    "label": "Inspections",
    "category": "Property",
    "description": "Manage inspections within the Property area.",
    "availability": "prototype"
  },
  {
    "id": "service-requests",
    "label": "Service requests",
    "category": "Operations",
    "description": "Manage service requests within the Operations area.",
    "availability": "prototype"
  },
  {
    "id": "assets",
    "label": "Assets",
    "category": "Operations",
    "description": "Manage assets within the Operations area.",
    "availability": "prototype"
  },
  {
    "id": "announcements",
    "label": "Announcements",
    "category": "Communication",
    "description": "Manage announcements within the Communication area.",
    "availability": "prototype"
  },
  {
    "id": "check-ins",
    "label": "Check-ins",
    "category": "Reception",
    "description": "Manage check-ins within the Reception area.",
    "availability": "prototype"
  },
  {
    "id": "visitors",
    "label": "Visitors",
    "category": "Reception",
    "description": "Manage visitors within the Reception area.",
    "availability": "prototype"
  },
  {
    "id": "deliveries",
    "label": "Deliveries",
    "category": "Reception",
    "description": "Manage deliveries within the Reception area.",
    "availability": "prototype"
  },
  {
    "id": "access-log",
    "label": "Access log",
    "category": "Reception",
    "description": "Manage access log within the Reception area.",
    "availability": "prototype"
  },
  {
    "id": "help-requests",
    "label": "Help requests",
    "category": "Communication",
    "description": "Manage help requests within the Communication area.",
    "availability": "prototype"
  },
  {
    "id": "collections",
    "label": "Collections",
    "category": "Finance",
    "description": "Manage collections within the Finance area.",
    "availability": "prototype"
  },
  {
    "id": "receivables",
    "label": "Receivables",
    "category": "Finance",
    "description": "Manage receivables within the Finance area.",
    "availability": "prototype"
  },
  {
    "id": "payables",
    "label": "Payables",
    "category": "Finance",
    "description": "Manage payables within the Finance area.",
    "availability": "prototype"
  },
  {
    "id": "journal-entries",
    "label": "Journal entries",
    "category": "Finance",
    "description": "Manage journal entries within the Finance area.",
    "availability": "prototype"
  },
  {
    "id": "accounts-and-ledgers",
    "label": "Accounts & ledgers",
    "category": "Finance",
    "description": "Manage accounts & ledgers within the Finance area.",
    "availability": "prototype"
  },
  {
    "id": "reconciliation",
    "label": "Reconciliation",
    "category": "Finance",
    "description": "Manage reconciliation within the Finance area.",
    "availability": "prototype"
  },
  {
    "id": "property-finance",
    "label": "Property finance",
    "category": "Finance",
    "description": "Manage property finance within the Finance area.",
    "availability": "prototype"
  },
  {
    "id": "my-bookings",
    "label": "My bookings",
    "category": "Workspace",
    "description": "Manage my bookings within the Workspace area.",
    "availability": "prototype"
  },
  {
    "id": "find-a-space",
    "label": "Find a space",
    "category": "Workspace",
    "description": "Manage find a space within the Workspace area.",
    "availability": "prototype"
  },
  {
    "id": "membership",
    "label": "Membership",
    "category": "Workspace",
    "description": "Manage membership within the workspace area.",
    "availability": "prototype"
  },
  {
    "id": "invoices",
    "label": "Invoices",
    "category": "Finance",
    "description": "Manage invoices within the Finance area.",
    "availability": "prototype"
  },
  {
    "id": "my-properties",
    "label": "My properties",
    "category": "Property",
    "description": "Manage my properties within the Property area.",
    "availability": "prototype"
  },
  {
    "id": "income-statements",
    "label": "Income statements",
    "category": "Workspace",
    "description": "Manage income statements within the workspace area.",
    "availability": "prototype"
  },
  {
    "id": "documents",
    "label": "Documents",
    "category": "Governance",
    "description": "Manage documents within the Governance area.",
    "availability": "prototype"
  },
  {
    "id": "my-unit",
    "label": "My unit",
    "category": "People",
    "description": "Manage my unit within the People area.",
    "availability": "prototype"
  },
  {
    "id": "payments-and-dues",
    "label": "Payments & dues",
    "category": "Workspace",
    "description": "Manage payments & dues within the workspace area.",
    "availability": "prototype"
  },
  {
    "id": "assigned-jobs",
    "label": "Assigned jobs",
    "category": "Operations",
    "description": "Manage assigned jobs within the Operations area.",
    "availability": "prototype"
  },
  {
    "id": "sla-calendar",
    "label": "SLA calendar",
    "category": "Operations",
    "description": "Manage sla calendar within the Operations area.",
    "availability": "prototype"
  },
  {
    "id": "site-access",
    "label": "Site access",
    "category": "People",
    "description": "Manage site access within the People area.",
    "availability": "prototype"
  },
  {
    "id": "quotations",
    "label": "Quotations",
    "category": "Workspace",
    "description": "Manage quotations within the workspace area.",
    "availability": "prototype"
  },
  {
    "id": "work-history",
    "label": "Work history",
    "category": "Operations",
    "description": "Manage work history within the Operations area.",
    "availability": "prototype"
  }
];

navigationModules.push({ id: "security-governance", label: "Security & governance", category: "Platform", description: "Review platform security posture, privileged access and incident governance.", availability: "prototype" });
navigationModules.push({ id: "module-settings", label: "Module settings", category: "Administration", description: "Configure organization product modules.", availability: "prototype" });
navigationModules.push({ id: "role-access", label: "Role access", category: "Administration", description: "Assign visible modules to stakeholder roles.", availability: "prototype" });
navigationModules.push({ id: "location-configuration", label: "Location configuration", category: "Administration", description: "Configure module availability and role visibility per location.", availability: "prototype" });
navigationModules.push({ id: "organization-settings", label: "Organization settings", category: "Administration", description: "Manage organization identity, tax, regional and brand settings.", availability: "prototype" });
navigationModules.push({ id: "legal-entities-portfolio", label: "Legal entities & portfolio", category: "Administration", description: "Manage legal entity records and property portfolio relationships.", availability: "prototype" });
navigationModules.push({ id: "property-hierarchy", label: "Property hierarchy", category: "Property", description: "Manage buildings, floors, units and rentable resources.", availability: "prototype" });
navigationModules.push({ id: "availability-resources", label: "Availability & resources", category: "Bookings", description: "Review resource availability and shared booking conflicts.", availability: "prototype" });
navigationModules.push({ id: "pricing-policies", label: "Pricing & policies", category: "Bookings", description: "Configure resource rates, membership pricing, GST and booking policies.", availability: "prototype" });
navigationModules.push({ id: "payments-invoicing", label: "Payments & invoicing", category: "Finance", description: "Issue booking invoices, record offline collections and review refunds.", availability: "prototype" });
navigationModules.push({ id: "accounting-ledgers", label: "Accounting & ledgers", category: "Finance", description: "Review balanced journals, chart of accounts, trial balance and ledgers.", availability: "prototype" });


navigationModules.push({ id: "commercial-lease-documents", label: "Lease & documents", category: "Property", description: "Review commercial lease documents, key dates and tenancy obligations.", availability: "prototype" });
navigationModules.push({ id: "commercial-rent-charges", label: "Rent & charges", category: "Finance", description: "Review commercial rent schedules, charges and due dates.", availability: "prototype" });
navigationModules.push({ id: "commercial-cam-charges", label: "CAM & service charges", category: "Finance", description: "Review common-area maintenance and service charge statements.", availability: "prototype" });

const moduleByLabel = new Map(navigationModules.map(module => [module.label, module]));
export function getNavigationModule(label: string): NavigationModule {
  return moduleByLabel.get(label) ?? { id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"), label, category: "Workspace", description: "Workspace capability", availability: "preview" };
}

export function validateNavigationLabels(labels: string[]): string[] {
  return [...new Set(labels)].filter(label => !moduleByLabel.has(label));
}
