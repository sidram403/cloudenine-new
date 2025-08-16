export interface Cottage {
  id: number;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: string;
  images: string[];
  amenities: Array<{
    icon: string;
    name: string;
  }>;
}

export const cottages: Cottage[] = [
  {
    id: 1,
    name: "Lakefront Haven",
    shortDescription: "Stunning waterfront cottage with panoramic Lake Superior views and private beach access.",
    fullDescription: "Experience the ultimate lakefront getaway in this beautifully appointed cottage featuring floor-to-ceiling windows that frame breathtaking Lake Superior views. The open-concept living space seamlessly blends comfort with elegance, while the private deck offers the perfect spot for morning coffee or evening sunsets. With direct beach access and premium amenities throughout, this haven provides an unforgettable escape.",
    price: "$350/night",
    images: [
      "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    amenities: [
      { icon: "Wifi", name: "High-Speed WiFi" },
      { icon: "Car", name: "Free Parking" },
      { icon: "ChefHat", name: "Full Kitchen" },
      { icon: "Waves", name: "Lake View" },
      { icon: "TreePine", name: "Fireplace" },
      { icon: "Tv", name: "Smart TV" }
    ]
  },
  {
    id: 2,
    name: "Forest Retreat",
    shortDescription: "Cozy woodland cottage surrounded by towering pines with hiking trails at your doorstep.",
    fullDescription: "Nestled among towering pines and ancient maples, this charming forest retreat offers the perfect blend of rustic charm and modern comfort. The cottage features vaulted ceilings with exposed beams, a stone fireplace, and large windows that bring the forest indoors. Multiple hiking trails begin right at your doorstep, leading to hidden waterfalls and scenic overlooks.",
    price: "$275/night",
    images: [
      "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1571461/pexels-photo-1571461.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    amenities: [
      { icon: "Wifi", name: "High-Speed WiFi" },
      { icon: "Car", name: "Free Parking" },
      { icon: "ChefHat", name: "Full Kitchen" },
      { icon: "TreePine", name: "Forest View" },
      { icon: "TreePine", name: "Fireplace" },
      { icon: "Mountain", name: "Hiking Trails" }
    ]
  },
  {
    id: 3,
    name: "Sunrise Sanctuary",
    shortDescription: "East-facing cottage perfect for sunrise lovers with spacious deck and garden views.",
    fullDescription: "Wake up to spectacular sunrises over Lake Superior from this beautifully designed cottage. The east-facing orientation ensures natural light floods the space throughout the morning, while the spacious wraparound deck provides multiple vantage points for lake and garden views. The interior features an open floor plan with cathedral ceilings and a gourmet kitchen perfect for entertaining.",
    price: "$325/night",
    images: [
      "https://images.pexels.com/photos/1571511/pexels-photo-1571511.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    amenities: [
      { icon: "Wifi", name: "High-Speed WiFi" },
      { icon: "Car", name: "Free Parking" },
      { icon: "ChefHat", name: "Gourmet Kitchen" },
      { icon: "Sunrise", name: "Sunrise Views" },
      { icon: "Flower", name: "Garden Access" },
      { icon: "Coffee", name: "Coffee Station" }
    ]
  },
  {
    id: 4,
    name: "Family Lodge",
    shortDescription: "Spacious multi-bedroom cottage ideal for families and groups with game room and fire pit.",
    fullDescription: "This expansive family-friendly lodge comfortably accommodates larger groups with its multiple bedrooms and communal spaces. The great room features soaring ceilings and a massive stone fireplace, while the separate game room provides entertainment for all ages. Outside, the fire pit area and barbecue station create the perfect setting for memorable evenings under the stars.",
    price: "$450/night",
    images: [
      "https://images.pexels.com/photos/1571509/pexels-photo-1571509.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    amenities: [
      { icon: "Wifi", name: "High-Speed WiFi" },
      { icon: "Car", name: "Free Parking" },
      { icon: "ChefHat", name: "Full Kitchen" },
      { icon: "Users", name: "Sleeps 8+" },
      { icon: "Gamepad2", name: "Game Room" },
      { icon: "TreePine", name: "Fire Pit" }
    ]
  }
];

export const heroImages = [
  "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=1600",
  "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600",
  "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=1600",
  "https://images.pexels.com/photos/1571511/pexels-photo-1571511.jpeg?auto=compress&cs=tinysrgb&w=1600"
];

export const testimonials = [
  {
    name: "Sarah Johnson",
    rating: 5,
    comment: "Absolutely magical! The lakefront cottage exceeded all our expectations. Waking up to Lake Superior views every morning was a dream come true.",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100"
  },
  {
    name: "Mike & Lisa Chen",
    rating: 5,
    comment: "Perfect family getaway! The kids loved the game room while we enjoyed the peaceful deck. Already planning our return trip.",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100"
  },
  {
    name: "David Rodriguez",
    rating: 5,
    comment: "The forest retreat was exactly what we needed to disconnect and recharge. The hiking trails were incredible!",
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100"
  }
];

export const activities = [
  {
    title: "Tahquamenon Falls",
    description: "Experience one of Michigan's most spectacular waterfalls, just 20 minutes away.",
    image: "https://images.pexels.com/photos/1666065/pexels-photo-1666065.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    title: "Great Lakes Shipwreck Museum",
    description: "Discover maritime history at Whitefish Point Light Station.",
    image: "https://images.pexels.com/photos/1630039/pexels-photo-1630039.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    title: "Lake Superior Kayaking",
    description: "Paddle the crystal-clear waters of the world's largest freshwater lake.",
    image: "https://images.pexels.com/photos/994605/pexels-photo-994605.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    title: "Wilderness Hiking",
    description: "Explore miles of pristine trails through the Hiawatha National Forest.",
    image: "https://images.pexels.com/photos/618833/pexels-photo-618833.jpeg?auto=compress&cs=tinysrgb&w=400"
  }
];