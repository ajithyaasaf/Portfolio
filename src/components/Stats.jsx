import { STATS } from "../constants";
import { motion } from "framer-motion";

const Stats = () => {
    return (
        <div className="border-b border-line py-10">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
                {STATS.map((stat, index) => (
                    <motion.div
                        key={index}
                        whileInView={{ opacity: 1, y: 0 }}
                        initial={{ opacity: 0, y: 30 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center rounded-2xl border border-line bg-surface p-6 text-center transition-colors hover:border-line-strong hover:bg-surface-hover"
                    >
                        <span className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                            {stat.value}
                        </span>
                        <span className="mt-2 text-sm font-medium text-ink-muted">
                            {stat.label}
                        </span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Stats;
