import { Clock, Sparkles } from "lucide-react";
import Image from "next/image";
import BookingBtn from "../_component/BookingBtn";

const getSingleServices = async (id) => {
    const res = await fetch(
        `https://car-washing-system-cleanify-server.vercel.app/api/v1/services/${id}`,
        { cache: "no-store" } // optional
    );

    const data = await res.json();
    return data.data;
};

const ServiceDetailsPage = async ({ params }) => {
    const { slug } = await params;

    const service = await getSingleServices(slug);

    if (!service) {
        return (
            <div className="text-center py-20 text-gray-600">
                Service not found
            </div>
        );
    }

    const {
        name,
        description,
        price,
        duration,
        img,
        isFeatured,
        createdAt,
    } = service;

    return (
        <div className="max-w-7xl mx-auto px-4 py-16">
            {/* Header Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Image */}
                <div className="relative h-[420px] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                        src={img}
                        alt={name}
                        fill
                        className="object-cover"
                        priority
                    />

                    {isFeatured && (
                        <div className="absolute top-6 left-6 bg-emerald-600 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold">
                            <Sparkles className="w-4 h-4" />
                            Featured Service
                        </div>
                    )}
                </div>

                {/* Info */}
                <div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-6">
                        {name}
                    </h1>

                    <div className="flex items-center gap-6 mb-6">
                        <p className="text-3xl font-bold text-emerald-600">
                            ৳{price}
                        </p>

                        <div className="flex items-center gap-2 text-gray-600">
                            <Clock className="w-5 h-5" />
                            <span className="font-medium">
                                {duration} minutes
                            </span>
                        </div>
                    </div>

                    <BookingBtn service={service} />
                </div>
            </div>

            {/* Description */}
            <div className="mt-16 bg-white rounded-2xl shadow-lg p-10">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">
                    Service Description
                </h2>

                <div
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: description }}
                />
            </div>

            {/* Meta Info */}
            <div className="mt-10 text-sm text-gray-500 text-center">
                Service added on{" "}
                {new Date(createdAt).toLocaleDateString()}
            </div>
        </div>
    );
};

export default ServiceDetailsPage;
