const dropdownData = {
    open: false,
    showDropdown() {
        this.open = true;
    },
    hideDropdown() {
        this.open = false;
    },
    toggleDropdown() {
        this.open = !this.open
    }
}

export default dropdownData;