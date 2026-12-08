from odoo.addons.ptplus_payroll.models.account_chart_template import (
    AFF_UNION_DUES_RULES,
    RULE_CATEGORIES,
)


def migrate(cr, version):
    """
    Mark the salary rules that count for the union dues by default, the same
    ones that a new installation marks: the base wage and the absences that
    take pay away.
    """
    cr.execute(
        """
        UPDATE hr_salary_rule rule
        SET l10n_pt_affects_union_dues = TRUE
        WHERE rule.code IN %s
            AND EXISTS (
                SELECT 1
                FROM hr_salary_rule_hr_salary_rule_category_rel rel
                JOIN hr_salary_rule_category category
                    ON category.id = rel.hr_salary_rule_category_id
                WHERE rel.hr_salary_rule_id = rule.id
                    AND category.code IN %s
            )
        """,
        (AFF_UNION_DUES_RULES, RULE_CATEGORIES),
    )
