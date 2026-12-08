import {registry} from "@web/core/registry";
import {stepUtils} from "@web_tour/tour_utils";

registry.category("web_tour.tours").add("ptplus_payroll_pay_run_closing_day", {
    steps: () => [
        stepUtils.showAppsMenuItem(),
        {
            content: "Open the payroll app",
            trigger: '.o_app[data-menu-xmlid="hr_payroll.menu_hr_payroll_root"]',
            run: "click",
        },
        {
            content: "Open the payslips menu",
            trigger: '[data-menu-xmlid="hr_payroll.menu_hr_payroll_payslips"]',
            run: "click",
        },
        {
            content: "Open the pay runs",
            trigger: '[data-menu-xmlid="hr_payroll.menu_hr_payslip_run"]',
            run: "click",
        },
        {
            content: "Start a pay run",
            trigger: ".o_control_panel_main_buttons button.o-kanban-button-new",
            run: "click",
        },
        {
            // Odoo computes the period again when the structure changes:
            // choose it before the reference month.
            content: "Open the pay structures",
            trigger: ".modal [name='structure_id'] input",
            run: "click",
        },
        {
            content: "Choose the Portuguese structure",
            trigger:
                ".ui-autocomplete .ui-menu-item a:contains('PT: Pagamento Mensal')",
            run: "click",
        },
        {
            content: "The reference year and month set the period",
            trigger: ".modal [name='l10n_pt_reference_year'] input",
            run: "edit 2025",
        },
        {
            content: "Open the reference months",
            trigger: ".modal [name='l10n_pt_reference_period'] input",
            run: "click",
        },
        {
            content: "Choose November",
            trigger: ".o_select_menu_menu .o_select_menu_item:contains('November')",
            run: "click",
        },
        {
            content: "The work entries are counted from the 21st of October",
            trigger:
                ".modal button[data-field='l10n_pt_attendance_date_from'][value='10/21/2025']",
        },
        {
            content: "Open the last day of the counting of work entries",
            trigger: ".modal button[data-field='l10n_pt_attendance_date_to']",
            run: "click",
        },
        {
            content: "Close the counting of work entries on the 18th",
            trigger: ".modal input[data-field='l10n_pt_attendance_date_to']",
            run: "edit 11/18/2025",
        },
        {
            content: "Leave the date field",
            trigger: ".modal .modal-title",
            run: "click",
        },
        {
            content: "The work entries are counted up to the 18th of November",
            trigger:
                ".modal button[data-field='l10n_pt_attendance_date_to'][value='11/18/2025']",
        },
        {
            content: "Continue to the employees",
            trigger: ".modal-footer button:contains('Continue')",
            run: "click",
        },
        {
            content: "Select the employee",
            trigger:
                ".o_list_view tbody tr:has(td:contains('PT Tour Employee')) .o_list_record_selector",
            run: "click",
        },
        {
            content: "Create the pay run",
            trigger: ".modal-footer button.btn-primary:enabled:contains('Select')",
            run: "click",
        },
        {
            content: "Wait for the dialog to close",
            trigger: "body:not(:has(.modal-content))",
        },
        {
            content: "The payslip of the employee",
            trigger: ".o_list_view .o_data_row",
        },
    ],
});
