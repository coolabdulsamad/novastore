import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { IoCloseSharp, IoChevronDown, IoChevronForward } from "react-icons/io5";

// Main categories
const categories = [
  "Woman's Fashion",
  "Men's Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports",
  "Beauty",
  "Furniture",
  "Toys",
  "Home Appliances",
  "Groceries & Pets",
  "Health"
];

// Subcategories only for the ones you listed
const subCategories = {
  Sports: ["Football", "Basketball", "Tennis", "Running"],
  Beauty: ["Makeup", "Skincare", "Fragrances", "Haircare"],
  Fashion: ["Men", "Women", "Kids"],
  Furniture: ["Living Room", "Bedroom", "Office"],
  Toys: ["Action Figures", "Educational", "Outdoor", "Dolls"],
  Electronics: ["Phones", "Laptops", "Cameras", "Gaming"],
  "Home Appliances": ["Kitchen", "Laundry", "Air Conditioning"]
};

const SideNavigation = ({ isNavOpen, onClose }) => {
  const [openCategory, setOpenCategory] = useState(null);
  const [searchParams] = useSearchParams();

  const currentCategory = searchParams.get("category");
  const currentSub = searchParams.get("sub");

  const toggleCategory = (cat) => {
    setOpenCategory(openCategory === cat ? null : cat);
  };

  const activeClass = "text-red-600 font-semibold"; // style for active
  const normalClass = "hover:text-red-500 transition-colors";

  return (
    <>
      {/* Desktop Sidebar */}
      <nav data-aos='fade-right' data-aos-delay='500' className="hidden md:block w-64 border-r pr-4">
        <ul>
          {categories.map((category, index) => (
            <li key={index} className="py-2">
              {subCategories[category] ? (
                <div>
                  <button
                    className={`flex items-center justify-between w-full ${
                      currentCategory &&
                      currentCategory.toLowerCase() === category.toLowerCase()
                        ? activeClass
                        : normalClass
                    }`}
                    onClick={() => toggleCategory(category)}
                  >
                    {category}
                    {openCategory === category ? (
                      <IoChevronDown />
                    ) : (
                      <IoChevronForward />
                    )}
                  </button>
                  {openCategory === category && (
                    <ul className="ml-4 mt-2 space-y-1">
                      {subCategories[category].map((sub, i) => (
                        <li key={i}>
                          <Link
                            to={`/products?category=${encodeURIComponent(
                              category
                            )}&sub=${encodeURIComponent(sub)}`}
                            className={`block ${
                              currentSub &&
                              currentSub.toLowerCase() === sub.toLowerCase()
                                ? activeClass
                                : normalClass
                            }`}
                          >
                            {sub}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  to={`/products?category=${encodeURIComponent(category)}`}
                  className={`${
                    currentCategory &&
                    currentCategory.toLowerCase() === category.toLowerCase()
                      ? activeClass
                      : normalClass
                  }`}
                >
                  {category}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 bg-white z-50 transform transition-transform duration-300 ease-in-out ${
          isNavOpen ? "translate-x-0" : "-translate-x-full"
        } md:hidden`}
      >
        <div className="p-6">
          <div className="flex justify-end mb-4">
            <button onClick={onClose}>
              <IoCloseSharp className="text-3xl" />
            </button>
          </div>
          <ul>
            {categories.map((category, index) => (
              <li key={index} className="py-2 text-lg font-semibold">
                {subCategories[category] ? (
                  <div>
                    <button
                      className={`flex items-center justify-between w-full ${
                        currentCategory &&
                        currentCategory.toLowerCase() === category.toLowerCase()
                          ? activeClass
                          : normalClass
                      }`}
                      onClick={() => toggleCategory(category)}
                    >
                      {category}
                      {openCategory === category ? (
                        <IoChevronDown />
                      ) : (
                        <IoChevronForward />
                      )}
                    </button>
                    {openCategory === category && (
                      <ul className="ml-4 mt-2 space-y-1">
                        {subCategories[category].map((sub, i) => (
                          <li key={i}>
                            <Link
                              to={`/products?category=${encodeURIComponent(
                                category
                              )}&sub=${encodeURIComponent(sub)}`}
                              onClick={onClose}
                              className={`block ${
                                currentSub &&
                                currentSub.toLowerCase() === sub.toLowerCase()
                                  ? activeClass
                                  : normalClass
                              }`}
                            >
                              {sub}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    to={`/products?category=${encodeURIComponent(category)}`}
                    onClick={onClose}
                    className={`${
                      currentCategory &&
                      currentCategory.toLowerCase() === category.toLowerCase()
                        ? activeClass
                        : normalClass
                    }`}
                  >
                    {category}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default SideNavigation;
