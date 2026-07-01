import React from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Phone, Calendar, BadgeCent, MapPin, Inbox, Clock } from 'lucide-react';

export const InquiriesView: React.FC = () => {
  const { inquiries, currentUser, artists, t } = useApp();

  // Find the artist profile belonging to the logged-in user
  const userProfile = artists.find(art => art.userId === currentUser?.id) || artists[0];

  // Filter inquiries belonging to this artist
  const artistInquiries = inquiries.filter(inq => inq.artistId === userProfile.id);

  return (
    <div className="max-w-4xl mx-auto py-6 md:py-10 px-4 sm:px-6 animate-fade-in">
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">{t.receivedInquiriesTitle}</h1>
            <p className="text-sm text-gray-500 leading-relaxed">{t.receivedInquiriesSub}</p>
          </div>
          {userProfile && (
            <div className="mt-4 inline-flex items-center gap-1.5 py-1 px-3 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full">
              <span>EPK: {userProfile.bandName}</span>
            </div>
          )}
        </div>

        {/* List of inquiries */}
        {artistInquiries.length > 0 ? (
          <div className="space-y-6">
            {artistInquiries.map((inq) => (
              <div 
                key={inq.id} 
                className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs hover:border-indigo-100 hover:shadow-lg hover:shadow-gray-100/30 transition-all space-y-5"
              >
                {/* Header bar */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-gray-50 pb-4">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block">New Gig Inquiry</span>
                    <h3 className="text-lg font-bold text-gray-900">
                      {inq.venueName}
                    </h3>
                  </div>

                  {/* Date badge */}
                  <div className="flex items-center gap-1 bg-gray-50 text-gray-600 py-1.5 px-3 rounded-xl text-xs font-bold font-mono">
                    <Calendar size={14} className="text-gray-400" />
                    <span>{inq.eventDate}</span>
                  </div>
                </div>

                {/* Details list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  {/* Budget */}
                  <div className="flex items-center gap-2.5 bg-gray-50/50 p-3 rounded-2xl border border-gray-50">
                    <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                      <BadgeCent size={16} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-400 block">{t.offeredBudget.split(':')[0]}</span>
                      <span className="font-bold text-gray-900 font-mono">{inq.budget.toLocaleString()} ₪</span>
                    </div>
                  </div>

                  {/* Event Type */}
                  <div className="flex items-center gap-2.5 bg-gray-50/50 p-3 rounded-2xl border border-gray-50">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                      <Inbox size={16} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-400 block">{t.eventTypeLabel}</span>
                      <span className="font-bold text-gray-900">{inq.eventType}</span>
                    </div>
                  </div>
                </div>

                {/* Message block */}
                <div className="space-y-1.5 bg-slate-50 p-4 rounded-2xl border border-gray-100">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block">{t.inquiryMessage}</span>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                    {inq.message}
                  </p>
                </div>

                {/* Contact info (Private to Artist) */}
                <div className="border-t border-gray-50 pt-4 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center text-xs text-gray-500 font-medium">
                  <div className="flex flex-wrap gap-4">
                    <a 
                      href={`mailto:${inq.contactEmail}`} 
                      className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors"
                    >
                      <Mail size={14} className="text-gray-400" />
                      <span>{inq.contactEmail}</span>
                    </a>
                    
                    {inq.contactPhone && (
                      <a 
                        href={`tel:${inq.contactPhone}`} 
                        className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors"
                      >
                        <Phone size={14} className="text-gray-400" />
                        <span>{inq.contactPhone}</span>
                      </a>
                    )}
                  </div>

                  <span className="text-[10px] text-gray-400 font-bold uppercase flex items-center gap-1">
                    <Clock size={12} />
                    <span>Received: {new Date(inq.createdAt).toLocaleDateString()}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty inbox state */
          <div className="bg-white border border-dashed border-gray-200 rounded-3xl p-16 text-center max-w-xl mx-auto space-y-4">
            <div className="bg-gray-100 p-4 rounded-full w-fit mx-auto text-gray-400">
              <Inbox size={32} />
            </div>
            <h3 className="font-extrabold text-lg text-gray-900">{t.noInquiries.split('.')[0]}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              {t.noInquiries}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
