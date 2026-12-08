# A migration script is loaded on its own, outside the package of the module:
# a relative import does not work here.
# pylint: disable=odoo-addons-relative-import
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
        FROM hr_salary_rule_category category
        WHERE category.id = rule.category_id
            AND category.code IN %s
            AND rule.code IN %s
        """,
        (RULE_CATEGORIES, AFF_UNION_DUES_RULES),
    )
