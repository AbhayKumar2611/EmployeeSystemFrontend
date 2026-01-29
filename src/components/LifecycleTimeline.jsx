import React, { useMemo } from 'react'
import { FaUserPlus, FaUmbrellaBeach, FaUserTimes, FaArrowUp, FaExchangeAlt, FaCircle } from 'react-icons/fa'

const LifecycleTimeline = React.memo(({ lifecycle }) => {
    if (!lifecycle || lifecycle.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Lifecycle History</h3>
                <p className="text-gray-500 text-center py-4">No lifecycle events recorded yet.</p>
            </div>
        )
    }

    const getEventIcon = (eventType) => {
        const lowerType = eventType.toLowerCase()
        if (lowerType.includes('join') || lowerType.includes('hire')) {
            return <FaUserPlus className="text-green-500" size={24} />
        } else if (lowerType.includes('leave') || lowerType.includes('vacation')) {
            return <FaUmbrellaBeach className="text-yellow-500" size={24} />
        } else if (lowerType.includes('resign') || lowerType.includes('terminat')) {
            return <FaUserTimes className="text-red-500" size={24} />
        } else if (lowerType.includes('promot')) {
            return <FaArrowUp className="text-blue-500" size={24} />
        } else if (lowerType.includes('transfer')) {
            return <FaExchangeAlt className="text-purple-500" size={24} />
        }
        return <FaCircle className="text-gray-400" size={24} />
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    }

    // Sort by effectiveDate (newest first) - memoized
    const sortedLifecycle = useMemo(() => {
        return [...lifecycle].sort((a, b) => {
            return new Date(b.effectiveDate) - new Date(a.effectiveDate)
        })
    }, [lifecycle])

    return (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Lifecycle History</h3>
            
            <div className="space-y-4">
                {sortedLifecycle.map((event, index) => (
                    <div key={index} className="flex items-start space-x-4 pb-4 border-b border-gray-200 last:border-0">
                        <div className="flex-shrink-0 mt-1">
                            {getEventIcon(event.eventType)}
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <h4 className="font-semibold text-gray-800">{event.eventType}</h4>
                                <span className="text-sm text-gray-500">
                                    {formatDate(event.effectiveDate)}
                                </span>
                            </div>
                            {event.description && (
                                <p className="text-gray-600 text-sm mt-1">{event.description}</p>
                            )}
                            <p className="text-xs text-gray-400 mt-1">
                                Recorded: {formatDate(event.createdAt)}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
})

LifecycleTimeline.displayName = 'LifecycleTimeline'

export default LifecycleTimeline
