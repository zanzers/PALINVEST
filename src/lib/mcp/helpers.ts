

export const json = (data: unknown) => ({ content: [{ type: "text" as const, text: JSON.stringify(data, null, 2)}]});
 
export const fail = (message: string) => ({ isError: true, content: [{ type: "text" as const, text: message}]});
