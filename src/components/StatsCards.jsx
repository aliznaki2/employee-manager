import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { FiUsers, FiUserCheck, FiUserX, FiBriefcase } from "react-icons/fi";
import "./StatsCards.css";

function AnimatedCounter({ value, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const stepTime = Math.max(Math.floor(duration / end), 30);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span ref={ref}>{count}</span>;
}

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", damping: 20 } },
};

export default function StatsCards({ employees = [] }) {
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter((e) => e.status === "Actif").length;
  const inactiveEmployees = employees.filter((e) => e.status === "Inactif").length;
  const departments = [...new Set(employees.map((e) => e.department))].length;

  const stats = [
    {
      label: "Total Employés",
      value: totalEmployees,
      icon: FiUsers,
      gradient: "var(--gradient-primary)",
      color: "var(--accent-primary)",
    },
    {
      label: "Actifs",
      value: activeEmployees,
      icon: FiUserCheck,
      gradient: "var(--gradient-success)",
      color: "var(--accent-emerald)",
    },
    {
      label: "Inactifs",
      value: inactiveEmployees,
      icon: FiUserX,
      gradient: "var(--gradient-danger)",
      color: "var(--accent-rose)",
    },
    {
      label: "Départements",
      value: departments,
      icon: FiBriefcase,
      gradient: "var(--gradient-amber)",
      color: "var(--accent-amber)",
    },
  ];

  return (
    <motion.div
      className="stats-grid"
      variants={containerVariants}
      initial="hidden"
      animate="show"
      id="stats-cards"
    >
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          className="stat-card card-base"
          variants={cardVariants}
        >
          <div className="stat-card-header">
            <div
              className="stat-icon-wrapper"
              style={{ background: stat.gradient }}
            >
              <stat.icon />
            </div>
          </div>
          <div className="stat-card-body">
            <span className="stat-value">
              <AnimatedCounter value={stat.value} />
            </span>
            <span className="stat-label">{stat.label}</span>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
