import { Tabs } from "./ui/tabs";
import ResponsiveImage from "./responsive-image";

const outlets = [
  {
    title: "Fine Dine and Bars",
    value: "fine-dine",
    text: "Elevate your guests' experience with seamless table management, custom menu options, and flawless billing.",
    image: "outlets/fine_dine",
    alt: "Tables laid in a dine-in restaurant",
  },
  {
    title: "Food Courts",
    value: "food-courts",
    text: "Speed and efficiency are key in food courts, and Tacoza delivers! With quick order-taking and fast billing, you’ll keep queues short and customers happy.",
    image: "outlets/food_courts",
    alt: "People eating at a busy food court",
  },
  {
    title: "Cloud Kitchen",
    value: "cloud-kitchen",
    text: "No dining room, no problem. Take takeaway orders, send them to the kitchen and bill them from one screen.",
    image: "outlets/cloud_kitchen",
    alt: "Staff at work in a cloud kitchen",
  },
  {
    title: "Restaurants",
    value: "restaurants",
    text: "Run the floor from one screen: open tables, send orders to the kitchen, and settle bills without the paper.",
    image: "outlets/large_chain",
    alt: "A restaurant",
  },
  {
    title: "Bakery",
    value: "bakery",
    text: "Fast counter billing, with variants and add-ons for every size and topping.",
    image: "outlets/bakery",
    alt: "A bakery counter",
  },
];

export function TabsDemo() {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-20">
      <h2 className="text-2xl md:text-4xl font-bold mb-6">Perfect For Every Type of Restaurant</h2>
      <Tabs
        tabs={outlets.map((o) => ({
          title: o.title,
          value: o.value,
          content: (
            <div className="rounded-2xl overflow-hidden p-5 pb-0 sm:p-10 sm:pb-0 text-white bg-gradient-to-br from-rose-600 to-rose-700">
              <h3 className="text-xl font-bold mb-1">{o.title}</h3>
              <p className="mb-6">{o.text}</p>
              <div className="aspect-[2/1] rounded-t-xl overflow-hidden bg-white/10">
                <ResponsiveImage
                  name={o.image}
                  alt={o.alt}
                  sizes="(min-width: 1024px) 896px, (min-width: 640px) calc(100vw - 128px), calc(100vw - 72px)"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          ),
        }))}
      />
    </section>
  );
}
