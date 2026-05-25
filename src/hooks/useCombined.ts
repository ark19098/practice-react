import { useCallback, useRef, useState } from 'react';

interface UseVirtualListOptions {
    itemCount:       number;
    rowHeight?:      number;
    containerHeight?: number;
    overscan?:       number;
}

interface UseVirtualListResult {
    containerRef:   React.RefObject<HTMLDivElement | null>;
    scrollTop:      number;
    totalHeight:    number;
    startIndex:     number;
    endIndex:       number;
    handleScroll:   (e: React.UIEvent<HTMLDivElement>) => void;
    scrollToTop:    () => void;
    scrollToIndex:  (index: number) => void;
}

const DEFAULT_ROW_H    = 52;
const DEFAULT_CONT_H   = 600;
const DEFAULT_OVERSCAN = 3;

export function useVirtualList({
    itemCount,
    rowHeight      = DEFAULT_ROW_H,
    containerHeight = DEFAULT_CONT_H,
    overscan       = DEFAULT_OVERSCAN,
}: UseVirtualListOptions): UseVirtualListResult {
    const [scrollTop, setScrollTop]   = useState(0);
    const containerRef                = useRef<HTMLDivElement>(null);

    const totalHeight = itemCount * rowHeight;

    const startIndex = Math.max(
        0,
        Math.floor(scrollTop / rowHeight) - overscan
    );

    const visibleCount = Math.ceil(containerHeight / rowHeight);

    const endIndex = Math.min(
        itemCount - 1,
        Math.floor(scrollTop / rowHeight) + visibleCount + overscan
    );

    const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
        setScrollTop(e.currentTarget.scrollTop);
    }, []);

    const scrollToTop = useCallback(() => {
        if (!containerRef.current) return;
        containerRef.current.scrollTop = 0;
    }, []);

    const scrollToIndex = useCallback((index: number) => {
        if (!containerRef.current) return;
        containerRef.current.scrollTop = index * rowHeight;
    }, [rowHeight]);

    return {
        containerRef,
        scrollTop,
        totalHeight,
        startIndex,
        endIndex,
        handleScroll,
        scrollToTop,
        scrollToIndex,
    };
}


---------------------------------------------------------------------


import { useMemo } from 'react';

interface UseVirtualItemsOptions<T> {
    items:      T[];
    startIndex: number;
    endIndex:   number;
}

interface VirtualItem<T> {
    item:      T;
    realIndex: number;
}

export function useVirtualItems<T>({
    items,
    startIndex,
    endIndex,
}: UseVirtualItemsOptions<T>): VirtualItem<T>[] {
    return useMemo(() =>
        items
            .slice(startIndex, endIndex + 1)
            .map((item, i) => ({
                item,
                realIndex: startIndex + i,
            })),
        [items, startIndex, endIndex]
    );
}

--------------------------------------------------------


import { useMemo, useState } from "react";
import type { User } from "../types";

const PAGE_SIZE = 10;

export default function usePagination(users: User[], pageSize = PAGE_SIZE) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = useMemo(() => Math.ceil(users.length / pageSize), [users, pageSize]);
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    const pageData = useMemo(() => users.slice(start, end), [users, start, end]);
    const hasNext = currentPage < totalPages;
    const hasPrev = currentPage > 1;

    function goToPage(pageNumber: number) {
        setCurrentPage(pageNumber);
    }
    function nextPage() {
        setCurrentPage(prv => Math.min(prv + 1, totalPages));
    }
    function prevPage() {
        setCurrentPage(prv => Math.max(prv - 1, 1));
    }

    return {
        pageData,
        currentPage,
        totalPages,
        goToPage,
        nextPage,
        prevPage,
        hasNext,
        hasPrev,
    }

}

----------------------------------------------


import { useMemo, useState } from "react";
import type { User } from "../types";
import { sortUser, type Criteria, type Order } from "../utils/user/sort";

export default function useSort(users: User[]) {
    const [order, setOrder] = useState<Order>('asc');
    const [criteria, setCriteria] = useState<Criteria | null>(null)

    const sortedUsers = useMemo(() => {
        if (!criteria) return users;
        return sortUser(users, criteria, order);
    }, [users, criteria, order]);

    function handleSortToggle(newCriteria: Criteria,) {
        console.log(newCriteria, 'New sort');
        if (newCriteria === criteria) {
            setOrder(prv => prv === 'asc' ? 'desc' : 'asc');
        } else {
            setCriteria(newCriteria);
            setOrder('asc')
        }
    }

    return {
        sortedUsers,
        handleSortToggle,
        criteria,
        order,
    }
}

---------------------------------------------------


// debounce function
    function debounce(func, delay) {
      let timeoutId;
      return function (...args) {
        if (timeoutId) {
          clearTimeout(timeoutId);
        }
        timeoutId = setTimeout(() => {
          func(...args);
        }, delay);
      };
    }

    // adding debounce to the eventListner
    window.addEventListener("scroll", debounce(handleScroll, 500));


-----------------------------------------------------------------


import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  // 1. Handle Escape key to close
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // 2. Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    // Cleanup function in case component unmounts while open
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // 3. Early return if not open
  if (!isOpen) return null;

  // 4. Use Portal to append directly to document.body
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity"
      onClick={onClose} // Clicking the backdrop triggers close
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-md scale-100 rounded-xl bg-white p-6 shadow-2xl transition-transform"
        onClick={(e) => e.stopPropagation()} // Prevent clicks inside the modal from bubbling up to the backdrop
      >
        {/* Header Area */}
        <div className="mb-4 flex items-center justify-between">
          {title && <h2 className="text-xl font-semibold text-gray-900">{title}</h2>}
          <button
            onClick={onClose}
            className="rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Close modal"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content Area */}
        <div className="text-gray-600">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}

-----------------------------------------------------------

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<PersonalData>({
        resolver:      zodResolver(personalSchema),
        defaultValues: formData.personal,
    });

    function onSubmit(data: PersonalData) {
        // updateStep({ personal: data });
        // nextStep();
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <h2 className="text-xl font-semibold">Personal information</h2>

            <div className="flex flex-col gap-1">
                <label className="form-label" htmlFor="fullName">Full name</label>
                <input
                    id="fullName"
                    type="text"
                    placeholder="John Doe"
                    className={`input ${errors.fullName ? 'input-error' : ''}`}
                    {...register('fullName')}
                />
                {errors.fullName && <span className="error-msg">{errors.fullName.message}</span>}
            </div>

            <fieldset className="border-0 p-0 m-0">
                <legend className="form-label">Gender</legend>
                <div className="flex gap-4 mt-2">
                    {(['M', 'F', 'Other'] as const).map(g => (
                        <label key={g} className="flex items-center gap-2 cursor-pointer text-sm">
                            <input
                                type="radio"
                                value={g}
                                {...register('gender')}
                            />
                            {g === 'M' ? 'Male' : g === 'F' ? 'Female' : 'Other'}
                        </label>
                    ))}
                </div>
                {errors.gender && <span className="error-msg">{errors.gender.message}</span>}
            </fieldset>

----------------------------------------------

<div className="flex flex-col gap-1">
                <label className="form-label" htmlFor="department">Department</label>
                <select
                    id="department"
                    className={`input ${errors.department ? 'input-error' : ''}`}
                    {...register('department')}
                >
                    <option value="">Select department</option>
                    <option value="IT">IT</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="HR">HR</option>
                </select>
                {errors.department && <span className="error-msg">{errors.department.message}</span>}
            </div>

            <button type="submit" className="btn-primary mt-2 self-end">
                Next →
            </button>

-------------------------------------------

   function handleChange(payload: Partial<PersonalData>) {
        setLocal(prev => ({ ...prev, ...payload }));
    }

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        const validationErrors = validatePersonal(local);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        dispatch({ type: 'UPDATE_PERSONAL', payload: local });
        onNext();
    }
    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
            <div className="flex flex-col gap-1">
                <label htmlFor="fullName">Full Name</label>
                <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    value={local.fullName}
                    onChange={(e) => handleChange({ fullName: e.target.value })}
                    className={`input ${errors.fullName ? 'input-error' : ''}`}
                />
                {errors.fullName && <span className="error-msg">{errors.fullName}</span>}
            </div>
            <fieldset className="border-0 p-0 m-0">
                <legend className="form-label">Gender</legend>
                <div className="flex gap-4 mt-2">
                    {(['M', 'F', 'Other'] as const).map(g => (
                        <label key={g} className="flex items-center gap-2 cursor-pointer text-sm">
                            <input
                                type="radio"
                                name="gender"
                                value={g}
                                checked={local.gender === g}
                                onChange={() => handleChange({ gender: g })}
                            />
                            {g === 'M' ? 'Male' : g === 'F' ? 'Female' : 'Other'}
                        </label>
                    ))}
                </div>
                {errors.gender && <span className="error-msg">{errors.gender}</span>}
            </fieldset>

            <div className="flex flex-col gap-1">
                <label className="form-label" htmlFor="department">Department</label>
                <select
                    id="department"
                    name="department"
                    value={local.department}
                    onChange={(e) => handleChange({ department: e.target.value })}
                    className={`input ${errors.department ? 'input-error' : ''}`}
                >
                    <option value="">Select department</option>
                    <option value="IT">IT</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="HR">HR</option>
                </select>
                {errors.department && <span className="error-msg">{errors.department}</span>}
            </div>

----------------------------------------------


import { z } from 'zod';

export const personalSchema = z.object({
    fullName:   z.string().min(1, 'Full name is required'),
    gender:     z.enum(['M', 'F', 'Other'] as const, { error: () => ({ message: 'Gender is required' }) }),
    age:        z.number({ error: 'Age must be a valid number' }).min(1, 'Age must be at least 1').max(100, 'Age must be under 100'),
    dob:        z.string().min(1, 'Date of birth is required'),
    department: z.string().min(1, 'Department is required'),
});

export const addressSchema = z.object({
    line:  z.string().min(1, 'Address line is required'),
    city:  z.string().min(1, 'City is required'),
    state: z.string().min(1, 'State is required'),
    zip:   z.string().regex(/^\d{5,6}$/, 'Enter a valid ZIP code'),
});

export const fullFormSchema = z.object({
    personal: personalSchema,
    address:  addressSchema,
});

export type PersonalData = z.infer<typeof personalSchema>;
export type AddressData  = z.infer<typeof addressSchema>;
export type FormData     = z.infer<typeof fullFormSchema>;
export type UserFormStep = 'PERSONAL' | 'ADDRESS' | 'REVIEW';

----------------------------------------------

export type UserFormStep = 'PERSONAL' | 'ADDRESS' | 'REVIEW';

export interface PersonalData {
    fullName: string;
    gender: 'M' | 'F' | 'Other';
    age: number;
    dob: string;
    department: string;
}

export interface AddressData {
    line: string;
    city: string;
    state: string;
    zip: string;
}

export interface FormData {
    personal: PersonalData;
    address: AddressData;
}

export type FormAction =
    | { type: 'UPDATE_PERSONAL'; payload: Partial<PersonalData> }
    | { type: 'UPDATE_ADDRESS'; payload: Partial<AddressData> }
    | { type: 'RESET' }

---------------------------------------------------------------

const CatalogPage = lazy(() => import('./CatalogPage'))
const AnalyticsPage = lazy(() =>
  // Named export — demonstrates how to lazy-load non-default exports
  import('./AnalyticsPage').then((m) => ({ default: m.AnalyticsPage })),
)

------------------------------------------------

import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  // 1. Handle Escape key to close
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // 2. Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    // Cleanup function in case component unmounts while open
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // 3. Early return if not open
  if (!isOpen) return null;

  // 4. Use Portal to append directly to document.body
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity"
      onClick={onClose} // Clicking the backdrop triggers close
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-md scale-100 rounded-xl bg-white p-6 shadow-2xl transition-transform"
        onClick={(e) => e.stopPropagation()} // Prevent clicks inside the modal from bubbling up to the backdrop
      >
        {/* Header Area */}
        <div className="mb-4 flex items-center justify-between">
          {title && <h2 className="text-xl font-semibold text-gray-900">{title}</h2>}
          <button
            onClick={onClose}
            className="rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Close modal"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content Area */}
        <div className="text-gray-600">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}