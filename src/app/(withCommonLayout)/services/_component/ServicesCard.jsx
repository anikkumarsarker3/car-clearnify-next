
import Image from 'next/image';
import { Clock, Sparkles } from 'lucide-react';
import Link from 'next/link';

const ServicesCard = ({ service }) => {
    const { name, description, price, duration, img, isFeatured } = service || {};

    return (
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            {/* Image Section */}
            <div className="relative h-64 bg-gradient-to-br from-slate-800 to-slate-900">
                <Image
                    src={img || '/placeholder-car.jpg'} // fallback if img is missing
                    alt={name || 'Service Image'}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/30" />

                {/* Conditionally show Featured badge */}
                {isFeatured && (
                    <div className="absolute top-4 right-4 bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        Featured Service
                    </div>
                )}
            </div>

            {/* Content Section */}
            <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 line-clamp-1">{name}</h3>

                <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
                    {description}
                </p>

                {/* Footer: Price, Duration & Book Button */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-gray-200">
                    <div className="text-center sm:text-left">
                        <p className="text-3xl font-bold text-emerald-600">R{price}</p>
                        <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 mt-2">
                            <Clock className="w-5 h-5" />
                            <span className="font-medium">{duration} min</span>
                        </div>
                    </div>

                    {/* Book Service Button */}
                    <Link href={`/services/${service._id}`}

                        className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-emerald-300"
                    >
                        Book Service
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ServicesCard;