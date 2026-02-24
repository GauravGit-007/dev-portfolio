'use client';

import { useRef, useEffect, useState } from 'react';
import { useInView, motion, useSpring, useTransform } from 'framer-motion';
import { Container } from '@/components/container';

function CountUp({ value }: { value: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  // Try to split number and suffix (e.g., "8.4" and "/10")
  const match = value.match(/^([0-9.]+)(.*)$/);
  const number = match ? parseFloat(match[1]) : NaN;
  const suffix = match ? match[2] : '';

  const [displayValue, setDisplayValue] = useState(isNaN(number) ? value : '0');

  const spring = useSpring(0, {
    mass: 1,
    stiffness: 100,
    damping: 30,
  });

  const display = useTransform(spring, (current) => {
    if (isNaN(number)) return value;
    const formatted = number % 1 === 0 ? Math.floor(current) : current.toFixed(1);
    return `${formatted}${suffix}`;
  });

  useEffect(() => {
    if (isInView && !isNaN(number)) {
      spring.set(number);
    }
  }, [isInView, spring, number]);

  useEffect(() => {
    if (!isNaN(number)) {
      return display.on('change', (latest) => setDisplayValue(latest));
    }
  }, [display, number]);

  return <span ref={ref}>{displayValue}</span>;
}

const stats = [
  { label: 'ML Trading Accuracy', value: '74%' },
  { label: 'Automation Workflows', value: 'Multiple' },
  { label: 'Video Generation', value: 'Multi-Model' },
  { label: 'University CGPA', value: '8.4/10' }
];

export function StatsSection() {
  return (
    <section className="py-16 border-y border-border bg-muted/20">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-2xl md:text-3xl font-bold mb-2">
                <CountUp value={stat.value} />
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
