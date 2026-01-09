import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

function AccordionItem({ value, children, className = "", isOpen = false }) {
  return (
    <div
      className={`accordion-item ${className}`}
      data-value={value}
      data-state={isOpen ? "open" : "closed"}
    >
      {children}
    </div>
  );
}

function AccordionTrigger({ children, className = "", onClick, isOpen }) {
  return (
    <button
      className={`accordion-trigger ${className} ${isOpen ? "open" : ""}`}
      onClick={onClick}
      type="button"
    >
      <span>{children}</span>
      <ChevronDown className={`accordion-chevron ${isOpen ? "open" : ""}`} />
    </button>
  );
}

function AccordionContent({ children, className = "", isOpen }) {
  return (
    <div className={`accordion-content ${className} ${isOpen ? "open" : ""}`}>
      <div className="accordion-content-inner">{children}</div>
    </div>
  );
}

function Accordion({ type = "single", collapsible = true, children, className = "" }) {
  const [openValue, setOpenValue] = useState(null);

  const handleToggle = (value) => {
    if (openValue === value && collapsible) {
      setOpenValue(null);
    } else {
      setOpenValue(value);
    }
  };

  // Clone children and inject props
  const childrenWithProps = React.Children.map(children, (child) => {
    if (React.isValidElement(child)) {
      const value = child.props.value || child.props["data-value"];
      const isOpen = openValue === value;

      // Clone the child and recursively process its children
      return React.cloneElement(
        child,
        { isOpen },
        React.Children.map(child.props.children, (grandChild) => {
          if (React.isValidElement(grandChild)) {
            if (grandChild.type === AccordionTrigger || grandChild.type?.displayName === "AccordionTrigger") {
              return React.cloneElement(grandChild, {
                isOpen,
                onClick: () => handleToggle(value),
              });
            }
            if (grandChild.type === AccordionContent || grandChild.type?.displayName === "AccordionContent") {
              return React.cloneElement(grandChild, {
                isOpen,
              });
            }
          }
          return grandChild;
        })
      );
    }
    return child;
  });

  return <div className={`accordion ${className}`}>{childrenWithProps}</div>;
}

Accordion.Item = AccordionItem;
Accordion.Trigger = AccordionTrigger;
Accordion.Content = AccordionContent;

AccordionItem.displayName = "AccordionItem";
AccordionTrigger.displayName = "AccordionTrigger";
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
