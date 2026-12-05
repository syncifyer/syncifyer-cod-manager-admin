import type { ConditionDefinition, LookupOption, Rule } from "src/types/rules";

/** Dev-only copy of plugin/includes/Rules/ConditionSchema.php (English). */
const numberOps = [
  { value: "gt", label: "is more than" },
  { value: "gte", label: "is at least" },
  { value: "lt", label: "is less than" },
  { value: "lte", label: "is at most" },
  { value: "between", label: "is between", input: "number_range" as const },
];
const containsOps = [
  { value: "any", label: "contains any of" },
  { value: "all", label: "contains all of" },
  { value: "none", label: "contains none of" },
];
const inOps = [
  { value: "in", label: "is one of" },
  { value: "not_in", label: "is not one of" },
];
const isOps = [
  { value: "is", label: "yes" },
  { value: "is_not", label: "no" },
];

export const mockConditions: ConditionDefinition[] = [
  { type: "cart_subtotal", group: "Cart", label: "Cart subtotal", operators: numberOps, input: "number", unit: "currency" },
  { type: "cart_total", group: "Cart", label: "Cart total", operators: numberOps, input: "number", unit: "currency" },
  { type: "item_count", group: "Cart", label: "Number of items", operators: numberOps, input: "number" },
  { type: "cart_weight", group: "Cart", label: "Total weight", operators: numberOps, input: "number", unit: "weight" },
  { type: "products", group: "Cart", label: "Products in cart", operators: containsOps, input: "lookup", lookup: "products", searchable: true },
  { type: "categories", group: "Cart", label: "Product categories in cart", operators: containsOps, input: "lookup", lookup: "categories", searchable: true },
  { type: "shipping_classes", group: "Cart", label: "Shipping classes in cart", operators: containsOps, input: "lookup", lookup: "shipping_classes" },
  { type: "contains_virtual", group: "Cart", label: "Cart has virtual or downloadable products", operators: isOps, input: "none" },
  {
    type: "coupon",
    group: "Cart",
    label: "Coupons",
    operators: [
      { value: "any_coupon", label: "any coupon is used" },
      { value: "specific", label: "one of these coupons is used", input: "tags" },
      { value: "no_coupon", label: "no coupon is used" },
    ],
    input: "none",
    placeholder: "Type a coupon code and press Enter",
  },
  {
    type: "customer_status",
    group: "Customer",
    label: "Customer",
    operators: [
      { value: "logged_in", label: "is logged in" },
      { value: "guest", label: "is a guest" },
    ],
    input: "none",
  },
  { type: "user_role", group: "Customer", label: "User role", operators: inOps, input: "lookup", lookup: "roles" },
  { type: "country", group: "Location", label: "Country", operators: inOps, input: "lookup", lookup: "countries" },
  { type: "state", group: "Location", label: "State / province", operators: inOps, input: "lookup", lookup: "states", searchable: true },
  { type: "city", group: "Location", label: "City", operators: inOps, input: "tags", placeholder: "Type a city and press Enter" },
  {
    type: "postcode",
    group: "Location",
    label: "Postcode / PIN code",
    operators: [
      { value: "matches", label: "matches" },
      { value: "not_matches", label: "does not match" },
    ],
    input: "tags",
    placeholder: "e.g. 400001, 40*, 400001...400099",
    help: "Exact code, * for any characters, or a range with three dots.",
  },
  { type: "shipping_zone", group: "Shipping", label: "Shipping zone", operators: inOps, input: "lookup", lookup: "zones" },
  { type: "shipping_method", group: "Shipping", label: "Shipping method", operators: inOps, input: "lookup", lookup: "shipping_methods" },
  { type: "local_pickup", group: "Shipping", label: "Local pickup is chosen", operators: isOps, input: "none" },
];

export const mockRules: Rule[] = [
  {
    id: "r_demo1",
    enabled: true,
    name: "No COD above $300",
    mode: "disable",
    conditions: [{ type: "cart_total", operator: "gt", value: 300 }],
    message: "Cash on Delivery is available for orders up to $300.",
  },
  {
    id: "r_demo2",
    enabled: false,
    name: "COD only in Mumbai & Pune",
    mode: "allow_only",
    conditions: [{ type: "city", operator: "in", value: ["mumbai", "pune"] }],
    message: "Cash on Delivery is only available in Mumbai and Pune.",
  },
];

export const mockLookups: Record<string, LookupOption[]> = {
  products: [
    { value: "10", label: "Test Product (#10)" },
    { value: "11", label: "Gift Card (#11)" },
    { value: "12", label: "T-shirt (#12)" },
  ],
  categories: [
    { value: "15", label: "Clothing" },
    { value: "16", label: "Gift cards" },
    { value: "17", label: "Electronics" },
  ],
  shipping_classes: [
    { value: "20", label: "Heavy" },
    { value: "21", label: "Fragile" },
  ],
  zones: [
    { value: "1", label: "India" },
    { value: "0", label: "Locations not covered by your other zones" },
  ],
  shipping_methods: [
    { value: "flat_rate:1", label: "Flat rate (zone: India)" },
    { value: "local_pickup:2", label: "Local pickup (zone: India)" },
  ],
  countries: [
    { value: "IN", label: "India" },
    { value: "US", label: "United States (US)" },
    { value: "AE", label: "United Arab Emirates" },
  ],
  states: [
    { value: "IN:MH", label: "Maharashtra, India" },
    { value: "IN:GJ", label: "Gujarat, India" },
    { value: "IN:DL", label: "Delhi, India" },
  ],
  roles: [
    { value: "customer", label: "Customer" },
    { value: "wholesale", label: "Wholesale" },
    { value: "administrator", label: "Administrator" },
  ],
};
