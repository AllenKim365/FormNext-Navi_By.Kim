import React from 'react';
import { Exhibitor, NewsArticle } from '../types';
import { ChevronDownIcon, ChevronUpIcon, NewspaperIcon, GlobeAltIcon, MapIcon, SparklesIcon, StarIcon } from './Icons';

interface ExhibitorCardProps {
    exhibitor: Exhibitor;
    isSelected: boolean;
    isFavorite: boolean;
    onSelect: () => void;
    onToggleFavorite: () => void;
    onFetchNews: (name: string) => void;
    news: NewsArticle[];
    isLoadingNews: boolean;
    newsError: string | null;
    onGetDirections: () => void;
}

const ExhibitorCard: React.FC<ExhibitorCardProps> = ({
    exhibitor,
    isSelected,
    isFavorite,
    onSelect,
    onToggleFavorite,
    onFetchNews,
    news,
    isLoadingNews,
    newsError,
    onGetDirections
}) => {
    const handleNewsFetch = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent card selection when clicking the news button
        onFetchNews(exhibitor.name);
    };
    
    const handleDirectionsClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onSelect(); // Ensure this card is selected before getting directions
        setTimeout(onGetDirections, 50); // Give state a moment to update
    }

    const handleFavoriteToggle = (e: React.MouseEvent) => {
        e.stopPropagation();
        onToggleFavorite();
    };

    return (
        <li
            onClick={onSelect}
            className={`bg-white rounded-lg p-4 cursor-pointer transition-all duration-300 border-2 shadow-sm ${isSelected ? 'border-orange-500 bg-orange-50' : 'border-transparent hover:border-zinc-300'}`}
        >
            <div className="flex justify-between items-start space-x-3">
                <div className="flex-grow">
                    <h3 className="font-bold text-lg text-zinc-900">{exhibitor.name}</h3>
                    <p className="text-sm text-zinc-500">
                        {exhibitor.hall} / Booth {exhibitor.booth}
                    </p>
                </div>
                <div className="flex items-center flex-shrink-0 space-x-2">
                     <button 
                        onClick={handleFavoriteToggle} 
                        className={`p-1 rounded-full transition-colors duration-200 ${isFavorite ? 'text-amber-500 hover:text-amber-400' : 'text-zinc-400 hover:text-amber-500'}`}
                        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                     >
                        <StarIcon className="w-6 h-6" filled={isFavorite} />
                    </button>
                    {isSelected ? <ChevronUpIcon className="w-6 h-6 text-orange-500" /> : <ChevronDownIcon className="w-6 h-6 text-zinc-400" />}
                </div>
            </div>

            {isSelected && (
                <div className="mt-4 pt-4 border-t border-zinc-200 space-y-4 animate-fade-in">
                    <div className="flex items-center text-sm text-zinc-600">
                        <GlobeAltIcon className="w-5 h-5 mr-2 text-orange-500" /> Country: {exhibitor.country}
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {exhibitor.categories.map(cat => (
                            <span key={cat} className="text-xs bg-orange-100 text-orange-800 font-medium px-2.5 py-1 rounded-full">{cat}</span>
                        ))}
                    </div>
                    
                    <button 
                        onClick={handleDirectionsClick}
                        className="w-full flex items-center justify-center gap-2 text-center bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-md transition duration-200"
                    >
                        <MapIcon className="w-5 h-5" /> Get Directions
                    </button>

                    <div>
                        <button
                            onClick={handleNewsFetch}
                            disabled={isLoadingNews}
                            className="w-full flex items-center justify-center gap-2 text-center bg-zinc-700 hover:bg-zinc-800 text-white font-bold py-2 px-4 rounded-md transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoadingNews ? (
                                <>
                                    <SparklesIcon className="w-5 h-5 animate-pulse" /> Fetching News...
                                </>
                            ) : (
                                <>
                                    <NewspaperIcon className="w-5 h-5" /> Latest News
                                </>
                            )}
                        </button>
                    </div>

                    {newsError && <p className="text-sm text-red-500">{newsError}</p>}
                    
                    {news.length > 0 && (
                        <div className="space-y-3">
                            <h4 className="font-semibold text-zinc-700">Recent Articles:</h4>
                            <ul className="space-y-2">
                                {news.map((article, index) => (
                                    <li key={index} className="bg-zinc-100 p-3 rounded-lg">
                                        <a href={article.url} target="_blank" rel="noopener noreferrer" className="font-medium text-orange-600 hover:underline">
                                            {article.title}
                                        </a>
                                        <p className="text-sm text-zinc-600 mt-1">{article.snippet}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}
        </li>
    );
};

export default ExhibitorCard;