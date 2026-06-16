import React from 'react'
import SearchBox from '../filter/search-box';
import AddButton from './add-button';

type PageHeaderProps = {
    title: string;
    url?: string;
    buttonTitle?: string;
}

export default function PageHeader({title, url, buttonTitle}: PageHeaderProps
) {
  return (
    <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">{title}</h1>

        <div className="flex items-center gap-2">
            <SearchBox />
            {url && buttonTitle && <AddButton buttonTitle={buttonTitle} url={url} />}

        </div>

    </div>
  )
}
