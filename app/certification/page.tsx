import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const certificates = [
    '/images/c1.jpeg',
    '/images/c2.jpeg',
    '/images/c3.jpeg',
]

export default function CertificationsPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 bg-white">

                <section className="py-12 md:py-16">

                    <div className="max-w-7xl mx-auto">

                        <div className="text-center mb-10">
                            <h1
                                className="font-heading text-4xl md:text-5xl font-bold"
                                style={{ color: 'oklch(0.33 0.11 14)' }}
                            >
                                Certifications
                            </h1>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                            {certificates.map((image, index) => (
                                <div
                                    key={index}
                                    className="relative overflow-hidden"
                                >
                                    <Image
                                        src={image}
                                        alt={`Certificate ${index + 1}`}
                                        width={1200}
                                        height={1600}
                                        className="w-full h-auto object-contain"
                                    />
                                </div>
                            ))}

                        </div>

                    </div>

                </section>

            </main>

            <Footer />
        </div>
    )
}