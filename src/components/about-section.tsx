import Image from "next/image";
import { Leaf, Wheat } from "lucide-react";

export function AboutSection() {
    return (
        <section id="about" className="py-16 bg-background/50 dark:bg-card/40">
            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div className="rounded-lg overflow-hidden shadow-lg">
                    <Image
                        src="/images/coffee-farm.jpg"
                        alt="Man holding coffee beans"
                        width={600}
                        height={450}
                        data-ai-hint="coffee beans farm"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div>
                    <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">From Nature, With Love</h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        At TailoredSip, we believe the best ingredients make the best products. That's why we're committed to sourcing our coffee beans and wheat from farmers who prioritize sustainable, organic practices. Every sip and every bite is a testament to our dedication to quality and our respect for the environment.
                    </p>
                    <div className="mt-6 space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <Leaf className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold">Organic Coffee Beans</h3>
                                <p className="text-muted-foreground">Sustainably sourced from high-altitude farms.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <Wheat className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold">Local Organic Wheat</h3>
                                <p className="text-muted-foreground">For our pastries, baked fresh daily.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
