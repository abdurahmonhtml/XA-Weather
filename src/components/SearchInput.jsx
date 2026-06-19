function SearchInput({ onCityChange, onSearch }) {
  return (
    <>
      <h1>Enter the location</h1>
      <input
        type="text"
        placeholder="Enter the location"
        onChange={(e) => onCityChange(e.target.value)}
      />
      <button onClick={onSearch}>Discover</button>
    </>
  )
}

export default SearchInput
