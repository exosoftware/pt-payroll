import {PayslipBatchFormController} from "@hr_payroll/views/payslip_run_form/hr_payslip_run_form";
import {patch} from "@web/core/utils/patch";
import {serializeDate} from "@web/core/l10n/dates";

const ATTENDANCE_DATES = ["l10n_pt_attendance_date_from", "l10n_pt_attendance_date_to"];

patch(PayslipBatchFormController.prototype, {
    setup() {
        super.setup(...arguments);
        // The employee list creates the pay run from the "raw_record" of the
        // dialog, which Odoo fills with its own fields only. Add the
        // Portuguese ones: the kind of independent payslips and the period
        // for counting work entries, which the user may have changed.
        const actionService = this.actionService;
        this.actionService = Object.create(actionService, {
            doAction: {
                value: (action, options) => {
                    const rawRecord = action?.context?.raw_record;
                    if (rawRecord) {
                        const data = this.model.root.data;
                        rawRecord.l10n_pt_independent_slip =
                            data.l10n_pt_independent_slip || false;
                        for (const name of ATTENDANCE_DATES) {
                            rawRecord[name] = data[name]
                                ? serializeDate(data[name])
                                : false;
                        }
                    }
                    return actionService.doAction(action, options);
                },
            },
        });
    },
});
