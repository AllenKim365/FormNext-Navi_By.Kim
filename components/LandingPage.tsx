import React from 'react';
import { MapIcon, SearchIcon, StarIcon, NewspaperIcon } from './Icons';

interface LandingPageProps {
    onEnter: () => void;
}

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode; delay: string }> = ({ icon, title, children, delay }) => (
    <div className={`bg-white p-6 rounded-lg shadow-sm text-center animate-fade-in-up`} style={{ animationDelay: delay }}>
        <div className="flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mx-auto">
            {icon}
        </div>
        <h3 className="text-lg font-semibold mt-5 text-zinc-800">{title}</h3>
        <p className="text-sm text-zinc-500 mt-2">{children}</p>
    </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
    return (
        <main className="flex flex-col items-center justify-center min-h-screen bg-zinc-100 text-zinc-800 p-6 font-sans overflow-hidden">
            <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.6s ease-out forwards;
                    opacity: 0;
                }
            `}</style>
            
            <div className="text-center">
                <h1 className="text-5xl md:text-6xl font-bold text-orange-600 tracking-wider animate-fade-in-up">FormNavi 2025</h1>
                <p className="mt-4 text-lg md:text-xl text-zinc-600 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    Your smart guide to the premier additive manufacturing exhibition. Find exhibitors, plan your route, and stay informed.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 max-w-6xl w-full">
                <FeatureCard icon={<MapIcon className="w-8 h-8 text-orange-500" />} title="Interactive Floor Plan" delay="400ms">
                    Visualize the entire exhibition layout and get directions to any booth.
                </FeatureCard>
                <FeatureCard icon={<SearchIcon className="w-8 h-8 text-orange-500" />} title="Powerful Search" delay="600ms">
                    Instantly find exhibitors by name, booth number, or hall.
                </FeatureCard>
                <FeatureCard icon={<StarIcon className="w-8 h-8 text-orange-500" filled />} title="Personalized Favorites" delay="800ms">
                    Save key exhibitors to create your own personalized visit plan.
                </FeatureCard>
                <FeatureCard icon={<NewspaperIcon className="w-8 h-8 text-orange-500" />} title="AI-Powered News" delay="1000ms">
                    Get the latest news on any exhibitor, powered by Google Gemini.
                </FeatureCard>
            </div>

            <button
                onClick={onEnter}
                className="mt-12 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-12 rounded-lg text-xl transition-transform transform hover:scale-105 shadow-lg focus:outline-none focus:ring-4 focus:ring-orange-300 animate-fade-in-up"
                style={{ animationDelay: '1200ms' }}
            >
                Start Exploring
            </button>
            
            <footer className="absolute bottom-6 text-zinc-500 text-sm animate-fade-in-up" style={{ animationDelay: '1400ms' }}>
                &copy; {new Date().getFullYear()} FormNavi. All Rights Reserved.
            </footer>
        </main>
    );
};

export default LandingPage;
