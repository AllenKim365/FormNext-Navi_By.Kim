import React from 'react';
import { Exhibitor, Zone } from '../types';

interface MapViewProps {
    exhibitors: Exhibitor[];
    selectedExhibitor: Exhibitor | null;
    currentUserLocation: Zone;
    onSelectExhibitor: (exhibitor: Exhibitor) => void;
    favorites: string[];
}

const MapView: React.FC<MapViewProps> = ({ exhibitors, selectedExhibitor, currentUserLocation, onSelectExhibitor, favorites }) => {
    return (
        <div className="w-full h-full bg-white rounded-lg p-4 border border-zinc-200 shadow-sm flex flex-col">
            <h2 className="text-xl font-bold mb-4 text-center text-zinc-700">Exhibition Floor Plan</h2>
            <div className="flex-grow w-full h-full bg-zinc-100 rounded-md overflow-hidden">
                <svg viewBox="0 0 1200 800" className="w-full h-full">
                    <defs>
                        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                         <filter id="drop-shadow" x="-40%" y="-40%" width="180%" height="180%">
                            <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
                            <feOffset in="blur" dx="1" dy="2" result="offsetBlur" />
                            <feMerge>
                                <feMergeNode in="offsetBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                        <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#f97316" />
                          <stop offset="100%" stopColor="#ea580c" />
                        </linearGradient>
                    </defs>

                    {/* Detailed Floor Plan Background */}
                    <g id="floor-plan-background">
                        {/* Main Building Outline */}
                        <rect x="1" y="1" width="1198" height="798" fill="#f4f4f5" stroke="#d4d4d8" strokeWidth="2" rx="5" />
                        
                        {/* Center Walkway */}
                        <path d="M 550 0 V 800 M 650 0 V 800" stroke="#e4e4e7" strokeWidth="1" />
                        <rect x="550" y="0" width="100" height="800" fill="#fafafa" />
                        <text x="600" y="40" textAnchor="middle" fill="#a1a1aa" fontSize="20" fontWeight="bold">CONCOURSE</text>
                        
                        {/* Hall Outlines */}
                        <rect x="100" y="80" width="400" height="300" fill="#fff" stroke="#d4d4d8" strokeWidth="1.5" rx="3" />
                        <text x="300" y="50" textAnchor="middle" fill="#52525b" fontSize="24" fontWeight="bold">Hall 11.1</text>
                        
                        <rect x="100" y="420" width="400" height="300" fill="#fff" stroke="#d4d4d8" strokeWidth="1.5" rx="3" />
                        <text x="300" y="750" textAnchor="middle" fill="#52525b" fontSize="24" fontWeight="bold">Hall 11.0</text>
                        
                        <rect x="700" y="80" width="400" height="300" fill="#fff" stroke="#d4d4d8" strokeWidth="1.5" rx="3" />
                         <text x="900" y="50" textAnchor="middle" fill="#52525b" fontSize="24" fontWeight="bold">Hall 12.1</text>

                        <rect x="700" y="420" width="400" height="300" fill="#fff" stroke="#d4d4d8" strokeWidth="1.5" rx="3" />
                        <text x="900" y="750" textAnchor="middle" fill="#52525b" fontSize="24" fontWeight="bold">Hall 12.0</text>
                        
                        {/* Aisle markings (simplified) */}
                        <g stroke="#e4e4e7" strokeWidth="0.5">
                            <path d="M150 80 V 380 M200 80 V 380 M250 80 V 380 M300 80 V 380 M350 80 V 380 M400 80 V 380 M450 80 V 380" />
                            <path d="M150 420 V 720 M200 420 V 720 M250 420 V 720 M300 420 V 720 M350 420 V 720 M400 420 V 720 M450 420 V 720" />
                            <path d="M750 80 V 380 M800 80 V 380 M850 80 V 380 M900 80 V 380 M950 80 V 380 M1000 80 V 380 M1050 80 V 380" />
                            <path d="M750 420 V 720 M800 420 V 720 M850 420 V 720 M900 420 V 720 M950 420 V 720 M1000 420 V 720 M1050 420 V 720" />
                        </g>
                    </g>


                    {/* Navigation Path */}
                    {selectedExhibitor && currentUserLocation && (
                         <line
                            x1={currentUserLocation.coords.x}
                            y1={currentUserLocation.coords.y}
                            x2={selectedExhibitor.coords.x}
                            y2={selectedExhibitor.coords.y}
                            stroke="url(#line-gradient)"
                            strokeWidth="3"
                            strokeDasharray="8 6"
                            markerEnd="url(#arrow)"
                        >
                             <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2s" repeatCount="indefinite" />
                        </line>
                    )}
                    
                    {/* Exhibitor Pins */}
                    {exhibitors.map(exhibitor => {
                        const isSelected = selectedExhibitor?.id === exhibitor.id;
                        const isFavorite = favorites.includes(exhibitor.id) && !isSelected;

                        return (
                            <circle
                                key={exhibitor.id}
                                cx={exhibitor.coords.x}
                                cy={exhibitor.coords.y}
                                r={isSelected ? 8 : isFavorite ? 6 : 5}
                                fill={isSelected ? '#c2410c' : isFavorite ? '#f59e0b' : '#71717a'}
                                stroke={isSelected ? '#fb923c' : isFavorite ? '#fcd34d' : '#fff'}
                                strokeWidth="1.5"
                                onClick={() => onSelectExhibitor(exhibitor)}
                                className="cursor-pointer transition-all duration-300 hover:r-9"
                                filter="url(#drop-shadow)"
                            >
                                <title>{exhibitor.name} - {exhibitor.hall} / {exhibitor.booth}</title>
                            </circle>
                        );
                    })}

                    {/* Current Location Pin */}
                    {currentUserLocation && (
                        <g transform={`translate(${currentUserLocation.coords.x}, ${currentUserLocation.coords.y})`} filter="url(#drop-shadow)">
                            <circle
                                r="10"
                                fill="#f97316"
                                stroke="#fdba74"
                                strokeWidth="2"
                                style={{ transformOrigin: 'center' }}
                            >
                                <animateTransform 
                                    attributeName="transform" 
                                    type="scale" 
                                    values="1; 1.2; 1" 
                                    dur="2s" 
                                    repeatCount="indefinite" 
                                />
                            </circle>
                             <title>Your Location: {currentUserLocation.name}</title>
                        </g>
                    )}
                </svg>
            </div>
        </div>
    );
};

export default MapView;