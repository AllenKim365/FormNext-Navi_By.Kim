import React, { useState, useMemo, useCallback } from 'react';
import { Exhibitor, NewsArticle, Zone } from './types';
import { EXHIBITORS, ZONES } from './constants';
import { fetchNewsForExhibitor } from './services/geminiService';
import ExhibitorCard from './components/ExhibitorCard';
import MapView from './components/MapView';
import { SearchIcon, LocationMarkerIcon, XIcon, StarIcon, MenuIcon } from './components/Icons';
import LandingPage from './components/LandingPage';

const App: React.FC = () => {
    const [appEntered, setAppEntered] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedExhibitor, setSelectedExhibitor] = useState<Exhibitor | null>(null);
    const [currentUserLocation, setCurrentUserLocation] = useState<Zone>(ZONES[0]);
    const [news, setNews] = useState<NewsArticle[]>([]);
    const [isLoadingNews, setIsLoadingNews] = useState(false);
    const [newsError, setNewsError] = useState<string | null>(null);
    const [navigationPath, setNavigationPath] = useState<string[] | null>(null);
    const [selectedHall, setSelectedHall] = useState('All');
    const [favorites, setFavorites] = useState<string[]>([]);
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

    const halls = useMemo(() => ["All", ...Array.from(new Set(EXHIBITORS.map(e => e.hall).sort()))], []);

    const filteredExhibitors = useMemo(() => {
        return EXHIBITORS.filter(exhibitor => {
            const isFavorite = favorites.includes(exhibitor.id);
            const matchesHall = selectedHall === 'All' || exhibitor.hall === selectedHall;
            const matchesSearch = searchTerm === '' ||
                exhibitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                exhibitor.booth.toLowerCase().includes(searchTerm.toLowerCase());

            if (showFavoritesOnly) {
                return isFavorite && matchesHall && matchesSearch;
            }
            return matchesHall && matchesSearch;
        });
    }, [searchTerm, selectedHall, favorites, showFavoritesOnly]);
    
    const handleToggleFavorite = useCallback((exhibitorId: string) => {
        setFavorites(prev =>
            prev.includes(exhibitorId)
                ? prev.filter(id => id !== exhibitorId)
                : [...prev, exhibitorId]
        );
    }, []);

    const handleSelectExhibitor = (exhibitor: Exhibitor | null) => {
        setSelectedExhibitor(exhibitor);
        setNews([]);
        setNewsError(null);
        setNavigationPath(null);
    };

    const handleFetchNews = useCallback(async (exhibitorName: string) => {
        setIsLoadingNews(true);
        setNewsError(null);
        setNews([]);
        try {
            const articles = await fetchNewsForExhibitor(exhibitorName);
            setNews(articles);
        } catch (error) {
            console.error('Failed to fetch news:', error);
            setNewsError('Could not fetch latest news. Please try again later.');
        } finally {
            setIsLoadingNews(false);
        }
    }, []);
    
    const generateDetailedDirections = (start: Zone, end: Exhibitor): string[] => {
        const steps: string[] = [];
        const endBoothLetter = end.booth.charAt(0);

        steps.push(`Start from your current location: ${start.name}.`);

        if (start.hall === end.hall) {
            steps.push(`You are already in ${start.hall}.`);
            steps.push(`Proceed towards the area for booths starting with '${endBoothLetter}'.`);
            steps.push(`Look for your destination: Booth ${end.booth}.`);
        } else {
            steps.push(`Exit your current area and find the main concourse.`);
            steps.push(`Follow the overhead signs to navigate to ${end.hall}.`);
            steps.push(`Once inside ${end.hall}, find the section for booths starting with '${endBoothLetter}'.`);
            steps.push(`Locate your destination: Booth ${end.booth}.`);
        }
        return steps;
    };
    
    const getDirections = () => {
        if (!currentUserLocation || !selectedExhibitor) return;
        
        const path = generateDetailedDirections(currentUserLocation, selectedExhibitor);
        setNavigationPath(path);
    };

    if (!appEntered) {
        return <LandingPage onEnter={() => setAppEntered(true)} />;
    }

    return (
        <div className="flex flex-col h-screen font-sans bg-zinc-100 text-zinc-800 overflow-hidden">
            <header className="bg-white border-b border-zinc-200 p-4 shadow-sm flex items-center justify-between z-10">
                 <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 rounded-md hover:bg-zinc-100 text-zinc-600 hover:text-orange-600 transition-colors"
                        aria-label={isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
                    >
                        {isSidebarOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
                    </button>
                    <h1 className="text-2xl font-bold text-orange-600 tracking-wider">FormNavi 2025</h1>
                </div>
            </header>

            <div className="flex flex-1 min-h-0">
                {/* Left Panel */}
                <aside className={`
                    bg-white flex flex-col border-r border-zinc-200 flex-shrink-0
                    transition-all duration-300 ease-in-out
                    overflow-hidden
                    ${isSidebarOpen ? 'w-full md:w-1/3 lg:w-1/4 p-4' : 'w-0 p-0'}
                `}>
                    {/* Location Selector */}
                    <div className="mb-4">
                        <label htmlFor="location-select" className="flex items-center text-sm font-medium text-zinc-600 mb-2">
                            <LocationMarkerIcon className="w-5 h-5 mr-2 text-orange-500"/>
                            My Current Location
                        </label>
                        <select
                            id="location-select"
                            value={currentUserLocation.id}
                            onChange={(e) => {
                                const newLocation = ZONES.find(z => z.id === e.target.value);
                                if (newLocation) setCurrentUserLocation(newLocation);
                                setNavigationPath(null);
                            }}
                            className="w-full p-2 bg-zinc-50 border border-zinc-300 rounded-md focus:ring-orange-500 focus:border-orange-500 transition"
                        >
                            {ZONES.map(zone => <option key={zone.id} value={zone.id}>{zone.name}</option>)}
                        </select>
                    </div>

                    {/* Hall Filter */}
                    <div className="mb-4">
                        <label htmlFor="hall-select" className="block text-sm font-medium text-zinc-600 mb-2">Filter by Hall</label>
                        <select
                            id="hall-select"
                            value={selectedHall}
                            onChange={e => setSelectedHall(e.target.value)}
                            className="w-full p-2 bg-zinc-50 border border-zinc-300 rounded-md focus:ring-orange-500 focus:border-orange-500 transition"
                        >
                            {halls.map(hall => <option key={hall} value={hall}>{hall}</option>)}
                        </select>
                    </div>

                    {/* Search Bar */}
                    <div className="relative mb-4">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                           <SearchIcon className="w-5 h-5 text-zinc-400"/>
                        </div>
                        <input
                            type="text"
                            placeholder="Search exhibitors or booths..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full p-2 pl-10 bg-zinc-50 border border-zinc-300 rounded-md focus:ring-orange-500 focus:border-orange-500 transition"
                        />
                    </div>
                    
                    {/* Favorites Toggle */}
                    <div className="flex items-center justify-between mb-4 px-1">
                        <span className="flex items-center text-sm font-medium text-zinc-700">
                            <StarIcon className="w-5 h-5 mr-2 text-amber-500" filled/>
                            Show Favorites Only
                        </span>
                        <label htmlFor="favorites-toggle" className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" id="favorites-toggle" checked={showFavoritesOnly} onChange={() => setShowFavoritesOnly(!showFavoritesOnly)} className="sr-only peer" />
                            <div className="w-11 h-6 bg-zinc-300 rounded-full peer peer-focus:ring-2 peer-focus:ring-orange-400 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                        </label>
                    </div>

                    {/* Exhibitor List */}
                    <div className="flex-1 overflow-y-auto">
                        <ul className="space-y-2 pr-2">
                            {filteredExhibitors.length > 0 ? filteredExhibitors.map(exhibitor => (
                                <ExhibitorCard
                                    key={exhibitor.id}
                                    exhibitor={exhibitor}
                                    isSelected={selectedExhibitor?.id === exhibitor.id}
                                    isFavorite={favorites.includes(exhibitor.id)}
                                    onSelect={() => handleSelectExhibitor(exhibitor)}
                                    onToggleFavorite={() => handleToggleFavorite(exhibitor.id)}
                                    onFetchNews={handleFetchNews}
                                    news={selectedExhibitor?.id === exhibitor.id ? news : []}
                                    isLoadingNews={selectedExhibitor?.id === exhibitor.id && isLoadingNews}
                                    newsError={selectedExhibitor?.id === exhibitor.id ? newsError : null}
                                    onGetDirections={getDirections}
                                />
                            )) : (
                                <p className="text-center text-zinc-500 mt-8">No exhibitors match your criteria.</p>
                            )}
                        </ul>
                    </div>
                </aside>

                {/* Right Panel */}
                <main className="flex-1 flex flex-col p-4 bg-zinc-100 relative">
                     {navigationPath && selectedExhibitor && (
                         <div className="absolute top-4 left-4 right-4 bg-orange-50 border border-orange-300 text-orange-800 p-4 rounded-lg shadow-lg z-20 flex justify-between items-start">
                             <div>
                                <h3 className="font-bold text-lg mb-2">Directions to {selectedExhibitor.name}</h3>
                                <ol className="list-decimal list-inside space-y-1 text-orange-700">
                                    {navigationPath.map((step, index) => <li key={index}>{step}</li>)}
                                </ol>
                             </div>
                             <button onClick={() => setNavigationPath(null)} className="p-1 rounded-full hover:bg-orange-200 transition -mt-1 -mr-1">
                                <XIcon className="w-5 h-5"/>
                             </button>
                         </div>
                     )}
                    <MapView
                        exhibitors={EXHIBITORS}
                        selectedExhibitor={selectedExhibitor}
                        currentUserLocation={currentUserLocation}
                        onSelectExhibitor={handleSelectExhibitor}
                        favorites={favorites}
                    />
                </main>
            </div>
        </div>
    );
};

export default App;