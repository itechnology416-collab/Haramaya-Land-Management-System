
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const data = [
    { name: "Residential", value: 450, color: "#0ea5e9" },
    { name: "Commercial", value: 200, color: "#8b5cf6" },
    { name: "Agricultural", value: 300, color: "#10b981" },
    { name: "Public", value: 100, color: "#f59e0b" },
    { name: "Mixed", value: 50, color: "#6366f1" },
];

export function LandUseChart() {
    return (
        <Card className="col-span-1">
            <CardHeader>
                <CardTitle>Land Use Distribution</CardTitle>
                <CardDescription>Breakdown of registered parcels by type</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(value: number) => [value, "Parcels"]}
                                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                            />
                            <Legend
                                verticalAlign="bottom"
                                height={36}
                                formatter={(value) => <span className="text-sm text-muted-foreground ml-1">{value}</span>}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
