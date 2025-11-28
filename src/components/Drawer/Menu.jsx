import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { services } from "../../utils/constants";
import { AnimatePresence, motion } from "motion/react";

const MenuItem = ({ item, handleSubmenu }) => {
  return (
    <>
      <motion.button
        onClick={() => handleSubmenu(item)}
        key={item.title}
        className="flex gap-2"
      >
        <div className="flex-1 flex flex-col">
          <div className="flex items-center gap-2">
            <item.icon size={16} strokeWidth={1.75} />
            <span className="text-sm font-medium text-gray-800">
              {item.title}
            </span>
          </div>
          <div className="flex items-center  gap-2">
            <item.icon size={16} strokeWidth={1.75} opacity={0} />
            <p className="text-xs text-gray-500 text-left">
              {item.description}
            </p>
          </div>
        </div>

        {item.hasSubmenu && (
          <div className="flex items-center justify-center">
            <ChevronRight size={16} strokeWidth={1.75} />
          </div>
        )}
      </motion.button>
    </>
  );
};

const Menu = ({ setIsOpen }) => {
  const [activeSubmenu, setActiveSubmenu] = useState(services);
  const [menuStack, setMenuStack] = useState([]);
  const contentRefs = useRef([]);
  const [menuHeight, setMenuHeight] = useState("auto");

  const handleSubmenu = useCallback(
    (item) => {
      if (item.hasSubmenu) {
        setMenuStack((prev) => [...prev, activeSubmenu]);
        setActiveSubmenu(item.submenu);
      } 
    },
    [activeSubmenu]
  );

  const handleBack = useCallback(() => {
    if (menuStack.length === 0) {
      setIsOpen(false);
      return;
    }

    const updatedStack = [...menuStack];
    const previousMenu = updatedStack.pop();

    setMenuStack(updatedStack);
    setActiveSubmenu(previousMenu);
  }, [menuStack, activeSubmenu]);

  const completeMenu = useMemo(
    () => [...menuStack, activeSubmenu],
    [menuStack, activeSubmenu]
  );

  useEffect(() => {
    const lastIndex = completeMenu.length - 1;
    const lastMenuRef = contentRefs.current[lastIndex];

    if (lastMenuRef) {
      setMenuHeight(lastMenuRef.scrollHeight);
    }
  }, [completeMenu]);

  return (
    <div
      className="w-full h-full absolute inset-0 flex justify-center items-end p-4 z-30 bg-black/50 backdrop-blur-sm overflow-hidden"
      onClick={() => setIsOpen(false)}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.3 }}
        drag="y"
        dragConstraints={{ top: 0, bottom: "100%" }}
        dragElastic={0.2}
        onDragEnd={(_, info) => {
          if (info.offset.y > 150) {
            setIsOpen(false);
          }
        }}
        onClick={(e) => e.stopPropagation()}
        className="w-full bg-white rounded-[20px] flex flex-col gap-4 max-w-sm mx-auto py-6 overflow-hidden z-40"
      >
        {menuStack.length ? (
          <>
            <div className="w-full px-6">
              <button className="flex gap-3 items-center " onClick={handleBack}>
                <ChevronLeft size={12} strokeWidth={1.75} />
                <span className="text-xs">Back</span>
              </button>
            </div>
          </>
        ) : (
          <></>
        )}

        <motion.div
          initial={{ x: 0 }}
          animate={{ x: `${-100 * menuStack.length}%`, height: menuHeight }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="max-w-sm flex w-full shrink-0"
        >
          <AnimatePresence mode="popLayout">
            {completeMenu.map((menuItem, index) => {
              const isLast = completeMenu.length - 1 === index;
              return (
                <motion.div
                  ref={(el) => (contentRefs.current[index] = el)}
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isLast ? 1 : 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="flex flex-col gap-4 w-full shrink-0 px-6 h-fit"
                >
                  {menuItem.map((item) => (
                    <MenuItem
                      key={item.title}
                      item={item}
                      handleSubmenu={handleSubmenu}
                    />
                  ))}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Menu;
