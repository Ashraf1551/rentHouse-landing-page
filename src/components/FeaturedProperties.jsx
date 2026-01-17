import React from "react";
import { CardBody, CardContainer, CardItem } from "./ui/ThreeDCard";
import { ArrowRight, MapPin } from "lucide-react";

const properties = [
    {
        id: 1,
        title: "Modern Loft in Downtown",
        location: "New York, NY",
        price: "$3,500/mo",
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 2,
        title: "Seaside Villa",
        location: "Malibu, CA",
        price: "$8,200/mo",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 3,
        title: "Forest Cabin",
        location: "Portland, OR",
        price: "$2,800/mo",
        image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=800",
    }
];

export function FeaturedProperties() {
    return (
        <section className="py-12 md:py-24 bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Featured Properties
                    </h2>
                    <p className="text-neutral-400 max-w-xl mx-auto">
                        Hover over the cards to experience our new 3D view technology.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {properties.map((property) => (
                        <CardContainer key={property.id} className="inter-var">
                            <CardBody className="bg-zinc-900/50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto h-auto rounded-xl p-6 border  ">
                                <CardItem
                                    translateZ="50"
                                    className="text-xl font-bold text-neutral-600 dark:text-white"
                                >
                                    {property.title}
                                </CardItem>
                                <CardItem
                                    as="p"
                                    translateZ="60"
                                    className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300 flex items-center"
                                >
                                    <MapPin className="w-4 h-4 mr-1 text-cyan-400" /> {property.location}
                                </CardItem>
                                <CardItem translateZ="100" className="w-full mt-4">
                                    <img
                                        src={property.image}
                                        height="1000"
                                        width="1000"
                                        className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                                        alt="thumbnail"
                                    />
                                </CardItem>
                                <div className="flex justify-between items-center mt-20">
                                    <CardItem
                                        translateZ={20}
                                        as="div"
                                        className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white"
                                    >
                                        {property.price}
                                    </CardItem>
                                    <CardItem
                                        translateZ={20}
                                        as="button"
                                        className="px-4 py-2 rounded-xl bg-white text-black text-xs font-bold hover:bg-neutral-200 transition-colors"
                                    >
                                        View Details
                                    </CardItem>
                                </div>
                            </CardBody>
                        </CardContainer>
                    ))}
                </div>
            </div>
        </section>
    );
}
