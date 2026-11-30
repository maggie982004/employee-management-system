function Sidebar() {
  return (
    <aside className="sidebar">

      <h2>EMS</h2>

      <p className="menu-title">MAIN MENU</p>

      <nav>
        <ul>

          <li>
            <a href="#dashboard" className="sidebar-link active">
              Dashboard
            </a>
          </li>

          <li>
            <a href="#employees" className="sidebar-link">
              Employees
            </a>
          </li>

          <li>
            <a href="#departments" className="sidebar-link">
              Departments
            </a>
          </li>

          <li>
            <a href="#settings" className="sidebar-link">
              Settings
            </a>
          </li>

        </ul>
      </nav>

    </aside>
  );
}

export default Sidebar;