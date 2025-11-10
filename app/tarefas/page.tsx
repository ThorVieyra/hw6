"use client";

import { useEffect, useState } from "react";
import { useData } from "../../contexts/DataContext";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Trash2, CheckCircle2, Circle, Clock, Calendar as CalendarIcon } from "lucide-react";

const priorityColors = {
  low: "bg-blue-500/20 text-blue-400 border-blue-500/50",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
  high: "bg-red-500/20 text-red-400 border-red-500/50"
};

const priorityLabels = {
  low: "Baixa",
  medium: "Média",
  high: "Alta"
};

export default function TarefasPage() {
  const { tasks, fetchTasks, addTask, updateTask, deleteTask } = useData();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState("30");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !date) {
      return;
    }

    setIsSubmitting(true);
    await addTask({
      title,
      description,
      priority,
      date,
      time: time || null,
      duration: parseInt(duration) || 30
    });
    
    setTitle("");
    setDescription("");
    setPriority("medium");
    setDate(new Date().toISOString().split('T')[0]);
    setTime("");
    setDuration("30");
    setIsSubmitting(false);
  };

  const handleToggleComplete = async (taskId: string, completed: boolean) => {
    await updateTask(taskId, { completed: !completed });
  };

  const handleDelete = async (id: string) => {
    await deleteTask(id);
  };

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  const tasksForSelectedDate = tasks
    .filter(t => t.date === selectedDate)
    .sort((a, b) => {
      if (!a.time && !b.time) return 0;
      if (!a.time) return 1;
      if (!b.time) return -1;
      return a.time.localeCompare(b.time);
    });

  const timeSlots = Array.from({ length: 18 }, (_, i) => {
    const hour = i + 6;
    return `${hour.toString().padStart(2, '0')}:00`;
  });

  const tasksByTime = tasksForSelectedDate.reduce((acc, task) => {
    const timeKey = task.time || "sem-horario";
    if (!acc[timeKey]) acc[timeKey] = [];
    acc[timeKey].push(task);
    return acc;
  }, {} as Record<string, typeof tasks>);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-foreground mb-1">Gerenciador de Tarefas</h1>
        <p className="text-muted-foreground">Organize suas tarefas e cronograma diário</p>
      </div>

      <Tabs defaultValue="cronograma" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 lg:w-auto lg:inline-grid">
          <TabsTrigger value="cronograma" className="gap-2">
            <CalendarIcon className="h-4 w-4" />
            Cronograma
          </TabsTrigger>
          <TabsTrigger value="todas" className="gap-2">
            <Circle className="h-4 w-4" />
            Todas as Tarefas
          </TabsTrigger>
        </TabsList>

        <TabsContent value="cronograma" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Adicionar Tarefa</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Título</Label>
                    <Input
                      id="title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Ex: Estudar React"
                      className="bg-background"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Descrição (opcional)</Label>
                    <Textarea
                      id="description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Detalhes sobre a tarefa..."
                      className="bg-background resize-none"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="priority">Prioridade</Label>
                    <Select value={priority} onValueChange={(value: any) => setPriority(value)}>
                      <SelectTrigger className="bg-background">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Baixa</SelectItem>
                        <SelectItem value="medium">Média</SelectItem>
                        <SelectItem value="high">Alta</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date">Data</Label>
                    <Input
                      id="date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="bg-background"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="time">Horário</Label>
                      <Input
                        id="time"
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="bg-background"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="duration">Duração (min)</Label>
                      <Input
                        id="duration"
                        type="number"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        placeholder="30"
                        className="bg-background"
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Adicionando..." : "Adicionar Tarefa"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="bg-card border-border lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Cronograma do Dia</CardTitle>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-auto bg-background"
                  />
                </div>
              </CardHeader>
              <CardContent>
                {tasksForSelectedDate.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    Nenhuma tarefa para este dia
                  </p>
                ) : (
                  <div className="space-y-2 max-h-[600px] overflow-y-auto">
                    {timeSlots.map((slot) => {
                      const slotTasks = tasksByTime[slot];
                      if (!slotTasks) return null;

                      return (
                        <div key={slot} className="border-l-2 border-primary/30 pl-4 py-2">
                          <div className="flex items-center gap-2 mb-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">{slot}</span>
                          </div>
                          <div className="space-y-2">
                            {slotTasks.map((task) => (
                              <div
                                key={task.id}
                                className={`p-3 rounded-lg ${
                                  task.completed ? 'bg-muted/50 opacity-60' : 'bg-muted'
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <button
                                    onClick={() => handleToggleComplete(task.id, task.completed)}
                                    className="mt-1 text-muted-foreground hover:text-primary transition-colors"
                                  >
                                    {task.completed ? (
                                      <CheckCircle2 className="h-5 w-5 text-primary" />
                                    ) : (
                                      <Circle className="h-5 w-5" />
                                    )}
                                  </button>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <p className={`text-foreground ${task.completed ? 'line-through' : ''}`}>
                                        {task.title}
                                      </p>
                                      <Badge className={priorityColors[task.priority]}>
                                        {priorityLabels[task.priority]}
                                      </Badge>
                                      <Badge variant="outline" className="text-xs">
                                        {task.duration} min
                                      </Badge>
                                    </div>
                                    {task.description && (
                                      <p className={`text-sm text-muted-foreground mt-1 ${task.completed ? 'line-through' : ''}`}>
                                        {task.description}
                                      </p>
                                    )}
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleDelete(task.id)}
                                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}

                    {tasksByTime["sem-horario"] && (
                      <div className="border-l-2 border-muted-foreground/30 pl-4 py-2 mt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">Sem horário definido</span>
                        </div>
                        <div className="space-y-2">
                          {tasksByTime["sem-horario"].map((task) => (
                            <div
                              key={task.id}
                              className={`p-3 rounded-lg ${
                                task.completed ? 'bg-muted/50 opacity-60' : 'bg-muted'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <button
                                  onClick={() => handleToggleComplete(task.id, task.completed)}
                                  className="mt-1 text-muted-foreground hover:text-primary transition-colors"
                                >
                                  {task.completed ? (
                                    <CheckCircle2 className="h-5 w-5 text-primary" />
                                  ) : (
                                    <Circle className="h-5 w-5" />
                                  )}
                                </button>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <p className={`text-foreground ${task.completed ? 'line-through' : ''}`}>
                                      {task.title}
                                    </p>
                                    <Badge className={priorityColors[task.priority]}>
                                      {priorityLabels[task.priority]}
                                    </Badge>
                                  </div>
                                  {task.description && (
                                    <p className={`text-sm text-muted-foreground mt-1 ${task.completed ? 'line-through' : ''}`}>
                                      {task.description}
                                    </p>
                                  )}
                                </div>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleDelete(task.id)}
                                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
