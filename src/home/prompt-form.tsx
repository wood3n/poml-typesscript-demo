import React, { useState } from "react";
import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { Trash2 } from "lucide-react";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  role: z.string().min(1, "角色不能为空").max(500, "角色描述过长"),
  task: z.string().min(1, "任务不能为空").max(1000, "任务描述过长"),
  outputFormat: z.string().max(1000, "输出格式描述过长").optional(),
  examples: z
    .array(
      z.object({
        input: z.string().min(1, "示例输入不能为空"),
        output: z.string().min(1, "示例输出不能为空")
      })
    )
    .max(5, "最多只能添加5个示例")
    .optional()
});

type FormValues = z.infer<typeof formSchema>;

/**
 * TODO:pomljs 在当前版本的导出组件和类型定义上存在问题，以后版本修复了再完善
 */
const PromptForm: React.FC = () => {
  const [exampleCount, setExampleCount] = useState(0);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      role: "",
      task: "",
      outputFormat: "",
      examples: []
    }
  });

  const addExample = () => {
    if (exampleCount < 5) {
      setExampleCount((prev) => prev + 1);
      const currentExamples = form.getValues("examples") || [];
      form.setValue("examples", [...currentExamples, { input: "", output: "" }]);
    }
  };

  const removeExample = (index: number) => {
    const currentExamples = form.getValues("examples") || [];
    const newExamples = currentExamples.filter((_, i) => i !== index);
    form.setValue("examples", newExamples);
    setExampleCount((prev) => prev - 1);
  };

  return (
    <div className="flex h-full space-x-4 p-4">
      {/* 左侧表单区域 */}
      <Card className="flex-1">
        <CardHeader>
          <CardTitle>POML Prompt 生成器</CardTitle>
          <CardDescription>基于 POML (Prompt Orchestration Markup Language) 构建 AI 提示词</CardDescription>
        </CardHeader>
        <CardContent className="overflow-auto">
          <Form {...form}>
            <form className="space-y-6">
              {/* 角色字段 */}
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>角色 (Role)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="例如：你是一个专业的软件工程师，擅长解释复杂的技术概念"
                        className="min-h-[80px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>定义 AI 助手的角色和身份</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 任务字段 */}
              <FormField
                control={form.control}
                name="task"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>任务 (Task)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="例如：请解释什么是 React Hooks，并给出使用示例"
                        className="min-h-[80px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>描述需要完成的具体任务</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 输出格式字段 */}
              <FormField
                control={form.control}
                name="outputFormat"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>输出格式 (Output Format)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="例如：请用简洁的语言回答，包含代码示例，并分点说明"
                        className="min-h-[60px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>指定期望的响应格式和风格</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 示例字段 */}
              <div className="space-y-4">
                <FormLabel>示例 (Examples)</FormLabel>
                <FormDescription>提供输入输出示例来指导 AI 的理解</FormDescription>

                {form.watch("examples")?.map((_, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">示例 {index + 1}</span>
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeExample(index)}>
                        <Trash2 />
                      </Button>
                    </div>
                    <div className="space-y-4">
                      <FormField
                        control={form.control}
                        name={`examples.${index}.input`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>输入</FormLabel>
                            <FormControl>
                              <Textarea placeholder="用户输入" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`examples.${index}.output`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>期望输出</FormLabel>
                            <FormControl>
                              <Textarea placeholder="AI 响应" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </Card>
                ))}

                {exampleCount < 5 && (
                  <Button type="button" variant="outline" onClick={addExample} className="w-full">
                    + 添加示例
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      {/* 右侧预览区域 */}
      <Card className="flex-1">
        <CardHeader>
          <CardTitle>Prompt 预览</CardTitle>
          <CardDescription>实时查看生成的 POML 提示词</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h1 className="mb-4 text-2xl">角色</h1>
            {form.watch("role")}
          </div>
          <div>
            <h1 className="mb-4 text-2xl">任务</h1>
            {form.watch("task")}
          </div>
          <div>
            <h1 className="mb-4 text-2xl">输出格式</h1>
            {form.watch("outputFormat")}
          </div>
          <div>
            <h1 className="mb-4 text-2xl">示例</h1>
            {form.watch("examples")?.map((example, index) => (
              <div key={index}>
                <h2 className="mb-2 text-xl">示例 {index + 1}</h2>
                <p>
                  <strong>输入:</strong> {example.input}
                </p>
                <p>
                  <strong>期望输出:</strong> {example.output}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PromptForm;
