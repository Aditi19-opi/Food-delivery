import React from "react";
import "./sidebar.css";
import { NavLink } from "react-router-dom";
import {
  ChartIcon,
  HomeIcon,
  ListIcon,
  PackageIcon,
  PlusCircleIcon,
  SettingsIcon,
} from "../Icons";

const SideBar = () => {
  return (
    <aside className="sidebar" aria-label="Admin Navigation">
      <div className="sidebar-section-label">Menu Management</div>
      <nav className="sidebar-options">
        <NavLink to="/" end className="sidebar-option">
          <span className="sidebar-icon">
            <HomeIcon />
          </span>
          <div className="sidebar-text">
            <p>Overview</p>
            <span>Operations hub</span>
          </div>
        </NavLink>

        <NavLink to="/add" className="sidebar-option">
          <span className="sidebar-icon">
            <PlusCircleIcon />
          </span>
          <div className="sidebar-text">
            <p>Add Items</p>
            <span>Publish new dishes</span>
          </div>
        </NavLink>

        <NavLink to="/list" className="sidebar-option">
          <span className="sidebar-icon">
            <ListIcon />
          </span>
          <div className="sidebar-text">
            <p>Menu Catalog</p>
            <span>Browse &amp; remove</span>
          </div>
        </NavLink>

        <NavLink to="/orders" className="sidebar-option">
          <span className="sidebar-icon">
            <PackageIcon />
          </span>
          <div className="sidebar-text">
            <p>Orders</p>
            <span>Track &amp; fulfill</span>
          </div>
        </NavLink>

        <NavLink to="/analytics" className="sidebar-option">
          <span className="sidebar-icon">
            <ChartIcon />
          </span>
          <div className="sidebar-text">
            <p>Analytics</p>
            <span>Revenue &amp; demand</span>
          </div>
        </NavLink>

        <NavLink to="/settings" className="sidebar-option">
          <span className="sidebar-icon">
            <SettingsIcon />
          </span>
          <div className="sidebar-text">
            <p>Settings</p>
            <span>Kitchen config</span>
          </div>
        </NavLink>
      </nav>
    </aside>
  );
};

export default SideBar;
