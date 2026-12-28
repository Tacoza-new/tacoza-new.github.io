import { cn } from "./lib/utils";
import {
  IconAdjustmentsBolt,
  IconCloud,
  IconCurrencyDollar,
  IconEaseInOut,
  IconHeart,
  IconHelp,
  IconRouteAltLeft,
  IconTerminal2,
} from "@tabler/icons-react";

export function FeaturesSectionDemo() {
  const features = [
    {
      title: "Built for restaurants",
      description:
        "For cafes, restaurants, bakeries, bars and food courts.",
      icon: <IconTerminal2 />,
    },
    {
      title: "Ease of use",
      description:
        "As familiar as a bill book, without the paper.",
      icon: <IconEaseInOut />,
    },
    {
      title: "Takes every payment",
      description:
        "Cash, card and UPI, or a mix of them on one bill.",
      icon: <IconCurrencyDollar />,
    },
    {
      title: "Owner dashboard",
      description: "Manage your outlet on the web from wherever you are.",
      icon: <IconCloud />,
    },
    {
      title: "Table management",
      description: "See free and occupied tables at a glance.",
      icon: <IconRouteAltLeft />,
    },
    {
      title: "Support when you need it",
      description:
        "Reach us by phone or email.",
      icon: <IconHelp />,
    },
    {
      title: "Simple to start",
      description: "Book a demo and we will help you get set up.",
      icon: <IconAdjustmentsBolt />,
    },
    {
      title: "Made for you",
      description: "Designed around how restaurants work every day.",
      icon: <IconHeart />,
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 relative z-10 pb-14 max-w-7xl mx-auto">
      {features.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index} />
      ))}
    </div>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r py-5 md:py-8 lg:py-10 relative group/feature ",
        (index === 0 || index === 4) && "lg:border-l ",
        index < 4 && "lg:border-b ",
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-rose-100  to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-rose-100  to-transparent pointer-events-none" />
      )}
      <div className="mb-2 md:mb-4 relative z-10 px-6 lg:px-10 text-neutral-600 ">{icon}</div>
      <h3 className="text-lg font-bold mb-2 relative z-10 px-6 lg:px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300  group-hover/feature:bg-rose-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-800 ">
          {title}
        </span>
      </h3>
      <p className="text-sm text-neutral-600 max-w-xs relative z-10 px-6 lg:px-10">
        {description}
      </p>
    </div>
  );
};
