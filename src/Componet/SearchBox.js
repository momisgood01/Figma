import searchBox from './SearchBox.css';
function  SearchBox() {
  return (
    
    <div> 
      {/* Search Courses */}
      <section className="container search-courses">
        <h2>Search Courses</h2>
        <div className="search-box d-flex justify-content-center gap-2 pt-3  ">
          <input type="text" placeholder="Search for courses..." />
          <button className="search-btn">Search</button>
        </div>
      </section>
    </div>
  );
}

export default SearchBox;
