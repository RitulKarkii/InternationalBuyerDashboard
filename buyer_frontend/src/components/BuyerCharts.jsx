import { PieChart, Pie, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState, useEffect } from 'react';

function BuyerCharts() {

    const [apiBuyers, setApiBuyers] = useState(0);
    const [manualBuyers, setManualBuyers] = useState(0);

    useEffect(() => {
    fetch('http://127.0.0.1:8000/api/buyer-stats')
        .then(response => response.json())
        .then(result => {
            setApiBuyers(result.apiBuyers);
            setManualBuyers(result.manualBuyers);
        })
        .catch(error => console.log(error));
}, []);

    const data = [
        { name: 'API Buyers', value: apiBuyers },
        { name: 'Manual Buyers', value: manualBuyers }
    ];

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        fill="#2563EB"
                        label
                    />
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}

export default BuyerCharts;