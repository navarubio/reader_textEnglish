import React from 'react';

const iconClass = "w-6 h-6";

export const PlayIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={iconClass}>
    <path d="M6.32 2.87a2.25 2.25 0 0 1 3.36 0l9.33 8.25a2.25 2.25 0 0 1 0 3.76l-9.33 8.25a2.25 2.25 0 0 1-3.36-1.88V4.75a2.25 2.25 0 0 1 0-1.88Z" />
  </svg>
);

export const ResumeIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={iconClass}>
    <path d="M6.32 2.87a2.25 2.25 0 0 1 3.36 0l9.33 8.25a2.25 2.25 0 0 1 0 3.76l-9.33 8.25a2.25 2.25 0 0 1-3.36-1.88V4.75a2.25 2.25 0 0 1 0-1.88Z" />
  </svg>
);

export const PauseIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={iconClass}>
    <path d="M5.25 3.75a.75.75 0 0 1 .75.75v15a.75.75 0 0 1-1.5 0V4.5a.75.75 0 0 1 .75-.75Zm12 0a.75.75 0 0 1 .75.75v15a.75.75 0 0 1-1.5 0V4.5a.75.75 0 0 1 .75-.75Z" />
  </svg>
);

export const StopIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={iconClass}>
    <path d="M4.5 4.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-1.5 0V5.25a.75.75 0 0 1 .75-.75Zm14.25 0a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-1.5 0V5.25a.75.75 0 0 1 .75-.75Z" />
    <path fillRule="evenodd" d="M12 3a.75.75 0 0 1 .75.75v16.5a.75.75 0 0 1-1.5 0V3.75A.75.75 0 0 1 12 3Z" clipRule="evenodd" />
  </svg>
);

export const TranslateIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0014.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/>
    </svg>
);

export const BookIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M11.72 6.11a.75.75 0 1 0-1.06-1.06l-5.66 5.66a.75.75 0 0 0 0 1.06l5.66 5.66a.75.75 0 0 0 1.06-1.06l-4.29-4.29 4.29-4.29Z" />
        <path fillRule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v15a.75.75 0 0 1-1.5 0V4.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
        <path d="M12.28 6.11a.75.75 0 1 0 1.06-1.06l5.66 5.66a.75.75 0 0 0 0 1.06l-5.66 5.66a.75.75 0 0 0-1.06-1.06l4.29-4.29-4.29-4.29Z" />
    </svg>
);


export const SpeakerIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || "w-5 h-5"}>
        <path d="M8 2.5a.5.5 0 0 1 .5.5v18a.5.5 0 0 1-1 0v-18a.5.5 0 0 1 .5-.5ZM12.5 5a.5.5 0 0 1 .5.5v14a.5.5 0 0 1-1 0v-14a.5.5 0 0 1 .5-.5ZM17 7.5a.5.5 0 0 1 .5.5v10a.5.5 0 0 1-1 0v-10a.5.5 0 0 1 .5-.5ZM3.5 9a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6a.5.5 0 0 1 .5-.5ZM21 9.5a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-1 0v-5a.5.5 0 0 1 .5-.5Z"/>
    </svg>
);

export const TrashIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || "w-5 h-5"}>
        <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.006a.75.75 0 0 1-.744.739h-8.318a.75.75 0 0 1-.744-.739L5.209 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.499-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clipRule="evenodd" />
    </svg>
);
