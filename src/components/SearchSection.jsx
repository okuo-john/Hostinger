import { Search } from 'lucide-react';
import "./SearchSection.css"

function SearchSection() {

    return (

        <div className="search-section">
            <div className="search-container">
                <Search className='search-icon' />
                <input type="text" id="search" placeholder="Type the domain you want" />
                <button id="search-btn">Search</button>
            </div>
            <div className="text">
                <h5>Free domain for 1 year</h5>
                <p>included with <a href="">yearly plans</a></p>
            </div>
        </div>
    )
}

export default SearchSection