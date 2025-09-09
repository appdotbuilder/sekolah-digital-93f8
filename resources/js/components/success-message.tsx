import React from 'react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface Props {
    title: string;
    message: string;
    type?: 'ppdb' | 'feedback';
}

export function SuccessMessage({ title, message, type = 'feedback' }: Props) {
    return (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
            <div className="flex items-start">
                <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-lg">✅</span>
                    </div>
                </div>
                <div className="ml-3">
                    <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
                        {title}
                    </h3>
                    <p className="mt-2 text-green-700 dark:text-green-300">
                        {message}
                    </p>
                    {type === 'ppdb' && (
                        <div className="mt-4 text-sm text-green-600 dark:text-green-400">
                            <p>Tim PPDB akan menghubungi Anda dalam 1x24 jam untuk informasi selanjutnya.</p>
                        </div>
                    )}
                    <div className="mt-4 flex space-x-3">
                        <Link href="/">
                            <Button size="sm" className="bg-green-600 text-white hover:bg-green-500">
                                Kembali ke Beranda
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}