import { render, screen } from "@testing-library/react";
import { Sidebar, SidebarMenuItem, SidebarProvider } from "../sidebar";
import { vi } from 'vitest';

// Mock the useTranslation hook
vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) => key,
    }),
}));

describe("Sidebar", () => {
    it("should render the sidebar with items", () => {
        render(
            <SidebarProvider>
                <Sidebar>
                    <SidebarMenuItem>
                        <span>Icon</span>
                        <span>Test Item</span>
                    </SidebarMenuItem>
                </Sidebar>
            </SidebarProvider>
        );
        expect(screen.getByText("Test Item")).toBeInTheDocument();
        expect(screen.getByText("Icon")).toBeInTheDocument();
    });
});
