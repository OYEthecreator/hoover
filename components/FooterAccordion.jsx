"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FooterAccordion({ groups }) {
  const [openIds, setOpenIds] = useState({});

  function toggleGroup(id) {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <div className="w-full divide-y divide-[#EAEAEA] border-y border-[#EAEAEA]">
      {groups.map((group) => {
        const isOpen = Boolean(openIds[group.id]);
        const panelId = `footer-accordion-${group.id}`;

        return (
          <div key={group.id} className="w-full">
            <button
              type="button"
              onClick={() => toggleGroup(group.id)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="focus-hoover flex w-full items-center justify-between py-5 sm:py-6 text-left text-[17px] sm:text-[18px] font-bold text-[#080808] hover:text-[#CC0025] transition-colors cursor-pointer"
            >
              <span>{group.title}</span>
              <ChevronDown
                className={`h-5 w-5 text-[#080808] shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : "rotate-0"
                }`}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>

            <div
              id={panelId}
              className="accordion-content"
              data-open={isOpen ? "true" : "false"}
            >
              <div className="accordion-inner">
                <ul className="flex flex-col gap-3 pb-6 pt-0.5 pl-0.5">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="text-[14px] sm:text-[15px] text-[#555555]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
